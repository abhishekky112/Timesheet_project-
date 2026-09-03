import { useEffect, useRef, useState, useCallback } from "react";
import {
  Camera,
  FileText,
  FolderOpen,
  Image,
  Link,
  Video,
  X,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import api from "../../data/api";

const sources = [
  { label: "Take Photo", Icon: Camera, accept: "image/*", capture: "environment" },
  { label: "Gallery", Icon: Image, accept: "image/*" },
  { label: "Record Video", Icon: Video, accept: "video/*", capture: "environment" },
  { label: "Browse Files", Icon: FolderOpen, accept: "*/*" },
];

// Server sometimes stores external_link as a JSON array, sometimes as a raw
// string, and occasionally with stray markdown-style brackets around it.
// This pulls a clean URL out of whatever shape shows up.
function parseExternalLinks(raw) {
  if (!raw) return [];
  let links = [];
  try {
    const parsed = JSON.parse(raw);
    links = Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    links = [raw];
  }
  return links
    .map((l) => {
      const match = String(l).match(/https?:\/\/[^\s"\]\)]+/);
      return match ? match[0] : l;
    })
    .filter(Boolean);
}

function guessMime(url = "") {
  const clean = url.split("?")[0].toLowerCase();
  if (/\.(png|jpe?g|gif|webp|bmp|svg)$/.test(clean)) return "image/*";
  if (/\.(mp4|mov|webm|avi|mkv)$/.test(clean)) return "video/*";
  if (/\.pdf$/.test(clean)) return "application/pdf";
  return "application/octet-stream";
}

export default function UploadProof({ taskId, onClose, onUploaded }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const executiveId = userInfo.Employee_Cd;

  const inputs = useRef([]);
  const pendingFilesRef = useRef([]);

  // Attachments already saved on the server for this task
  const [attachments, setAttachments] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Item currently pending a delete confirmation (either a "pending"
  // local item or a "server" saved attachment)
  const [confirmDeleteItem, setConfirmDeleteItem] = useState(null);

  // Files/links staged locally, not yet sent to the server
  const [pendingFiles, setPendingFiles] = useState([]);
  const [pendingLinks, setPendingLinks] = useState([]);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [referenceLink, setReferenceLink] = useState("");

  const [previewFile, setPreviewFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    pendingFilesRef.current = pendingFiles;
  }, [pendingFiles]);

  // Revoke any local object URLs on unmount
  useEffect(
    () => () => {
      pendingFilesRef.current.forEach((f) => f.preview && URL.revokeObjectURL(f.preview));
    },
    [],
  );

  const fetchAttachments = useCallback(() => {
    if (!taskId) return;
    setLoadingList(true);
    setListError("");
    api
      .post("task-proof", { operation: "list", task_id: taskId, executive_id: executiveId })
      .then(({ data }) => {
        if (data?.error) throw new Error(data.message);
        setAttachments(Array.isArray(data.data) ? data.data : []);
      })
      .catch((err) => {
        console.error("Failed to load attachments", err);
        setListError("Couldn't load attachments.");
      })
      .finally(() => setLoadingList(false));
  }, [taskId, executiveId]);

  useEffect(() => {
    fetchAttachments();
  }, [fetchAttachments]);

  const addFiles = (event) => {
    const files = Array.from(event.target.files || []);
    setPendingFiles((current) => [
      ...current,
      ...files.map((file) => ({
        id: `${file.name}-${file.lastModified}-${Date.now()}`,
        file,
        name: file.name,
        detail: `${Math.max(1, Math.round(file.size / 1024))} KB · Pending upload`,
        preview: URL.createObjectURL(file),
        mime: file.type,
      })),
    ]);
    event.target.value = "";
  };

  const removePendingFile = (id) => {
    setPendingFiles((current) => {
      const target = current.find((f) => f.id === id);
      if (target?.preview) URL.revokeObjectURL(target.preview);
      return current.filter((f) => f.id !== id);
    });
  };

  const addLink = () => {
    if (!referenceLink.trim()) return;
    setPendingLinks((current) => [
      ...current,
      { id: `link-${Date.now()}`, name: referenceLink.trim() },
    ]);
    setReferenceLink("");
    setShowLinkInput(false);
  };

  const removePendingLink = (id) => {
    setPendingLinks((current) => current.filter((l) => l.id !== id));
  };

 const handleDeleteExisting = async (proofId) => {
    setDeletingId(proofId);

    const prev = attachments;

    setAttachments((current) =>
      current.filter((a) => a.task_proof_id !== proofId)
    );

    try {
      const { data } = await api.post("task-proof", {
        operation: "delete",
        task_id: taskId,
        task_proof_id: proofId,
      });

      if (data.error) {
        throw new Error(data.message);
      }
    } catch (err) {
      console.error(err);
      setAttachments(prev);
      setListError("Couldn't delete proof.");
    } finally {
      setDeletingId(null);
    }
  };

  // Called from the delete (X) button on a row — just opens the confirm
  // dialog, doesn't delete anything yet.
  const requestDelete = (item) => {
    setConfirmDeleteItem(item);
  };

  // Called from the confirm dialog's "Delete" button — actually performs
  // the removal (local state splice for pending items, API call for
  // already-saved server attachments).
  const confirmDelete = () => {
    const item = confirmDeleteItem;
    if (!item) return;
    if (item.source === "pending") {
      item.kind === "file" ? removePendingFile(item.id) : removePendingLink(item.id);
    } else {
      handleDeleteExisting(item.attachmentId);
    }
    setConfirmDeleteItem(null);
  };

  const handleSubmit = async () => {
    if (!taskId || (pendingFiles.length === 0 && pendingLinks.length === 0)) {
      onClose();
      return;
    }
    setUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("operation", "add");
      formData.append("task_id", taskId);
      formData.append("executive_id", executiveId);
      formData.append("latitude", 12.21);
      formData.append("longitude", 32.12);
      pendingFiles.forEach((item) => formData.append("attachments[]", item.file));
      if (pendingLinks.length > 0) {
        formData.append("external_links", pendingLinks.map((l) => l.name).join(","));
      }
      const { data } = await api.post("task-proof", formData, {
        transformRequest: (d) => d,
        headers: { "Content-Type": undefined }, // let the browser set multipart boundary
      });
      if (data?.error) throw new Error(data.message);

      pendingFiles.forEach((item) => URL.revokeObjectURL(item.preview));
      setPendingFiles([]);
      setPendingLinks([]);
      await fetchAttachments();
      onUploaded && onUploaded();
      onClose();
    } catch (err) {
      console.error("Failed to upload proof", err);
      setUploadError(err.response?.data?.message || err.message || "Upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  };

  // Flatten server attachments into individual file/link rows
  const existingItems = attachments.flatMap((a) => {
  const items = [];

  if (a.proof_url) {
    items.push({
      id: `server-file-${a.task_proof_id}`,
      attachmentId: a.task_proof_id,
      source: "server",
      kind: "file",
      name: a.proof_url.split("/").pop(),
      detail: `${a.submitted_by_name || "Unknown"} · ${a.submitted_at || ""}`,
      previewSrc: a.proof_url,
      mime: guessMime(a.proof_url),
    });
  }
    parseExternalLinks(a.reference_url).forEach((url, i) => {
      items.push({
        id: `server-link-${a.task_proof_id}-${i}`,
        attachmentId: a.task_proof_id,
        source: "server",
        kind: "link",
        name: url,
        detail: `${a.submitted_by_name || "Unknown"} · ${a.submitted_at || ""}`,
        url,
      });
    });
    return items;
  });

  const pendingItems = [
    ...pendingFiles.map((f) => ({
      id: f.id,
      source: "pending",
      kind: "file",
      name: f.name,
      detail: f.detail,
      previewSrc: f.preview,
      mime: f.mime,
    })),
    ...pendingLinks.map((l) => ({
      id: l.id,
      source: "pending",
      kind: "link",
      name: l.name,
      detail: "Reference link · Pending upload",
      url: l.name,
    })),
  ];

  const displayItems = [...pendingItems, ...existingItems];

  return (
    <div className="up-overlay" onClick={onClose}>
      <style>{`
        .up-overlay {
          position: fixed;
          inset: 0;
          z-index: 1100;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          background: rgba(13, 11, 30, .32);
        }
        .up-sheet {
          position: relative;
          width: 100%;
          max-width: 430px;
          min-height: 200px;
          max-height: 88vh;
          overflow: hidden;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 25px 18px 12px;
          margin: 0 auto;
          border-radius: 23px 23px 0 0;
          background: #fff;
          box-shadow: 0 -8px 24px rgba(0,0,0,.15);
        }
        @media (min-width: 640px) {
          .up-overlay { align-items: center; padding: 24px; }
          .up-sheet {
            max-width: 455px;
            max-height: 85vh;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(20,10,50,.25);
          }
        }
        @media (min-height: 800px) and (min-width: 640px) {
          .up-sheet { max-height: 700px; }
        }
        @keyframes up-spin { to { transform: rotate(360deg); } }
        .up-spin { animation: up-spin 1s linear infinite; }
      `}</style>

      <section
        className="up-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-proof-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div style={styles.handle} />
        <header style={styles.header}>
          <Link size={25} color="#6300c4" />
          <h2 id="upload-proof-title" style={styles.title}>
            Upload Proof
          </h2>
        </header>

        <p style={styles.label}>Source</p>
        <div style={styles.grid}>
          {sources.map(({ label, Icon, accept, capture }, index) => (
            <label key={label} style={styles.source}>
              <input
                ref={(element) => {
                  inputs.current[index] = element;
                }}
                type="file"
                accept={accept}
                capture={capture}
                onChange={addFiles}
                style={{ display: "none" }}
              />
              <span style={styles.sourceIcon}>
                <Icon size={18} />
              </span>
              <span>{label}</span>
            </label>
          ))}
        </div>

        {showLinkInput ? (
          <div style={styles.linkRow}>
            <input
              autoFocus
              value={referenceLink}
              onChange={(event) => setReferenceLink(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && addLink()}
              placeholder="Paste reference link"
              style={styles.linkInput}
            />
            <button type="button" onClick={addLink} style={styles.addLink}>
              Add
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setShowLinkInput(true)} style={styles.reference}>
            Add Reference Link
          </button>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={styles.label}>Attachments ({displayItems.length})</p>
          {loadingList && <Loader2 size={20} className="up-spin" color="#6300c4" />}
        </div>
        {listError && <p style={styles.error}>{listError}</p>}

        <div style={styles.filesContainer}>
          {!loadingList && displayItems.length === 0 ? (
            <div style={styles.emptyState}>No attachments yet.</div>
          ) : (
            displayItems.map((item) => (
              <div
                key={item.id}
                style={styles.file}
                onClick={() =>
                  item.kind === "link"
                    ? window.open(item.url, "_blank", "noopener,noreferrer")
                    : setPreviewFile(item)
                }
              >
                <span style={styles.fileIcon}>
                  {item.kind === "link" ? <Link size={16} /> : <FileText size={16} />}
                </span>
                <span style={styles.fileCopy}>
                  <strong>{item.name}</strong>
                  <small>{item.detail}</small>
                </span>
                <button
                  type="button"
                  style={styles.remove}
                  disabled={deletingId === item.attachmentId}
                  onClick={(e) => {
                    e.stopPropagation();
                    requestDelete(item);
                  }}
                >
                  {deletingId === item.attachmentId ? (
                    <Loader2 size={14} className="up-spin" />
                  ) : (
                    <X size={16} />
                  )}
                </button>
              </div>
            ))
          )}
        </div>

        {previewFile && (
          <div style={styles.previewOverlay} onClick={() => setPreviewFile(null)}>
            <div style={styles.previewModal} onClick={(e) => e.stopPropagation()}>
              <button style={styles.closeButton} onClick={() => setPreviewFile(null)}>
                ✕
              </button>
              {previewFile.mime?.startsWith("image/") && (
                <img src={previewFile.previewSrc} alt={previewFile.name} style={styles.previewMedia} />
              )}
              {previewFile.mime?.startsWith("video/") && (
                <video controls style={styles.previewMedia}>
                  <source src={previewFile.previewSrc} />
                </video>
              )}
              {previewFile.mime === "application/pdf" && (
                <iframe src={previewFile.previewSrc} title="PDF Preview" style={styles.previewPdf} />
              )}
              {previewFile.mime === "application/octet-stream" && (
                <div style={{ padding: 24, textAlign: "center" }}>
                  <p>Preview not available for this file.</p>
                  <a href={previewFile.previewSrc} target="_blank" rel="noreferrer">
                    Open file
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Delete confirmation dialog */}
        {confirmDeleteItem && (
          <div
            style={styles.confirmOverlay}
            onClick={() => {
              if (deletingId !== confirmDeleteItem.attachmentId) setConfirmDeleteItem(null);
            }}
          >
            <div style={styles.confirmBox} onClick={(e) => e.stopPropagation()}>
              <div style={styles.confirmIconWrap}>
                <AlertTriangle size={20} color="#DC2626" />
              </div>
              <p style={styles.confirmTitle}>Remove this attachment?</p>
              <p style={styles.confirmName}>{confirmDeleteItem.name}</p>
              <p style={styles.confirmSub}>
                {confirmDeleteItem.source === "server"
                  ? "This will permanently delete it from the task."
                  : "This will remove it from your pending upload."}
              </p>
              <div style={styles.confirmActions}>
                <button
                  type="button"
                  style={styles.cancel}
                  disabled={deletingId === confirmDeleteItem.attachmentId}
                  onClick={() => setConfirmDeleteItem(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  style={{
                    ...styles.deleteConfirm,
                    opacity: deletingId === confirmDeleteItem.attachmentId ? 0.7 : 1,
                  }}
                  disabled={deletingId === confirmDeleteItem.attachmentId}
                  onClick={confirmDelete}
                >
                  {deletingId === confirmDeleteItem.attachmentId ? "Deleting…" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        )}

        {uploadError && <p style={styles.error}>{uploadError}</p>}

        <footer style={styles.footer}>
          <button type="button" style={styles.cancel} disabled={uploading} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            style={{ ...styles.submit, opacity: uploading ? 0.7 : 1 }}
            disabled={uploading}
            onClick={handleSubmit}
          >
            {uploading ? "Uploading…" : "Add Proof"}
          </button>
        </footer>
      </section>
    </div>
  );
}

const styles = {
  handle: {
    position: "absolute",
    top: 9,
    left: "50%",
    width: 36,
    height: 4,
    borderRadius: 99,
    background: "#dfe0e5",
    transform: "translateX(-50%)",
  },
  header: { display: "flex", alignItems: "center", gap: 7 },
  title: { margin: 0, color: "#211d2d", fontSize: 16, fontWeight: 750 },
  label: { margin: 0, color: "#4a4553", fontSize: 11, fontWeight: 750 },
  error: { margin: 0, color: "#DC2626", fontSize: 11, fontWeight: 600 },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  source: {
    height: 70,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    border: "1px dashed #48449c",
    borderRadius: 14,
    color: "#282332",
    fontSize: 10,
    cursor: "pointer",
  },
  sourceIcon: {
    width: 31,
    height: 31,
    display: "grid",
    placeItems: "center",
    color: "#3d00ae",
    borderRadius: "50%",
    background: "#faf5ff",
  },
  reference: {
    height: 30,
    padding: "0 12px",
    textAlign: "left",
    border: "1px solid #e4e2e9",
    borderRadius: 9,
    color: "#6d6b90",
    background: "#fff",
    fontSize: 11,
    cursor: "pointer",
  },
  linkRow: { display: "flex", gap: 7 },
  linkInput: {
    minWidth: 0,
    flex: 1,
    height: 35, 
    padding: "0 10px",
    border: "1px solid #b9b6c5",
    borderRadius: 9,
    outlineColor: "#310091",
  },
  addLink: { 
    padding: "0 14px",
    border: 0,
    borderRadius: 9,
    background: "#260084",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  filesContainer: {
    flex: 1,
    minHeight: 60,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 4,
    paddingRight: 4,
  },
  emptyState: {
    textAlign: "center",
    padding: "20px 0",
    color: "#9b98a6",
    fontSize: 12,
  },
  file: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    padding: "10px",
    borderRadius: 12,
    background: "#fff",
    boxShadow: "0 2px 10px rgba(30,25,50,.1)",
    flexShrink: 0,
    cursor: "pointer",
  },
  fileIcon: {
    width: 28,
    height: 28,
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    color: "#60606a",
    borderRadius: 7,
    background: "#f0f1f5",
  },
  fileCopy: { minWidth: 0, display: "grid", gap: 2, flex: 1, fontSize: 10 },
  remove: {
    padding: 2,
    border: 0,
    color: "#77727f",
    background: "transparent",
    cursor: "pointer",
  },
  footer: {
    display: "flex",
    gap: 10,
    paddingTop: 10,
    marginTop: "auto",
    borderTop: "1px solid #e6e5e9",
  },
  cancel: {
    flex: 1,
    height: 35,
    border: "1px solid #8f8c9b",
    borderRadius: 9,
    background: "#fff",
    fontSize: 11,
    cursor: "pointer",
  },
  submit: {
    flex: 1,
    height: 35,
    border: 0,
    borderRadius: 9,
    background: "#260084",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
  },
  previewOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.75)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  previewModal: {
    position: "relative",
    width: "95%",
    maxWidth: "700px",
    height: "85vh",
    background: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
  },
  previewMedia: { width: "100%", height: "100%", objectFit: "contain" },
  previewPdf: { width: "100%", height: "100%", border: "none" },
  closeButton: {
    position: "absolute",
    top: "10px",
    right: "10px",
    width: "36px",
    height: "36px",
    border: "none",
    borderRadius: "50%",
    background: "#fff",
    fontSize: "20px",
    cursor: "pointer",
    zIndex: 10000,
  },

  // --- delete confirmation dialog ---
  confirmOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10500,
    padding: 20,
  },
  confirmBox: {
    width: "100%",
    maxWidth: 320,
    background: "#fff",
    borderRadius: 16,
    padding: "22px 20px 18px",
    textAlign: "center",
    boxShadow: "0 20px 50px rgba(20,10,50,.3)",
  },
  confirmIconWrap: {
    width: 40,
    height: 40,
    margin: "0 auto 10px",
    display: "grid",
    placeItems: "center",
    borderRadius: "50%",
    background: "#FEE2E2",
  },
  confirmTitle: {
    margin: "0 0 4px",
    fontSize: 14,
    fontWeight: 750,
    color: "#211d2d",
  },
  confirmName: {
    margin: "0 0 6px",
    fontSize: 12,
    fontWeight: 600,
    color: "#4a4553",
    wordBreak: "break-word",
  },
  confirmSub: {
    margin: "0 0 18px",
    fontSize: 11.5,
    color: "#8a8695",
    lineHeight: 1.5,
  },
  confirmActions: {
    display: "flex",
    gap: 10,
  },
  deleteConfirm: {
    flex: 1,
    height: 35,
    border: 0,
    borderRadius: 9,
    background: "#DC2626",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
  },
};