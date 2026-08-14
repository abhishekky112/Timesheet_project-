// import { useState } from "react";
// import {
//   Check,
//   LoaderCircle,
//   Ban,
//   PauseCircle,
//   CheckCircle2,
//   RotateCcw,
//   CheckCheck,
//   XCircle,
//   Lock,
//   XOctagon,
// } from "lucide-react";
// import api from "../../data/api";
// import toast from "react-hot-toast";

// // Master status list — matches backend status_id values exactly.
// const STATUS_OPTIONS = [
//   {
//     value: "In Progress",
//     label: "In Progress",
//     description: "Work has started and currently ongoing.",
//     Icon: LoaderCircle,
//     color: "#187fd3",
//     background: "#e8f5ff",
//   },
//   {
//     value: "On Hold",
//     label: "On Hold",
//     description: "Temporarily paused.",
//     Icon: PauseCircle,
//     color: "#c58a00",
//     background: "#fff3cc",
//   },
//   {
//     value:"Blocked",
//     label: "Blocked",
//     description: "Can't continue due to dependency / issue.",
//     Icon: Ban,
//     color: "#dc2626",
//     background: "#fde3e3",
//   },
//   {
//     value: "Submitted for Review",
//     label: "Submitted for Review",
//     description: "Task is completed and awaiting review.",
//     Icon: CheckCircle2,
//     color: "#18a84a",
//     background: "#e5ffe9",
//   },
//    {
//     value: "Completed",
//     label: "Completed",
//     description: "Task is completed .",
//     Icon: CheckCheck,
//     color: "#18a84a",
//     background: "#e5ffe9",
//   },
//   // {
//   //   value: "Under Review",
//   //   label: "Under Review",
//   //   description: "Under Review.",
//   //   Icon: LoaderCircle,
//   //   color: "#187fd3",
//   //   background: "#e8f5ff",
//   // },
//   // {
//   //   value: "Rework Required",
//   //   label: "Rework Required",
//   //   description: "Reviewer requested changes.",
//   //   Icon: RotateCcw,
//   //   color: "#c2540a",
//   //   background: "#ffedd9",
//   // },
//   // {
//   //   value: "Approved",
//   //   label: "Approved",
//   //   description: "Reviewed and approved.",
//   //   Icon: CheckCheck,
//   //   color: "#18a84a",
//   //   background: "#e5ffe9",
//   // },
//   // {
//   //   value: "Rejected",
//   //   label: "Rejected",
//   //   description: "Reviewed and rejected.",
//   //   Icon: XCircle,
//   //   color: "#dc2626",
//   //   background: "#fde3e3",
//   // },
//   // {
//   //   value: "Closed",
//   //   label: "Closed",
//   //   description: "Task is closed.",
//   //   Icon: Lock,
//   //   color: "#5f5b69",
//   //   background: "#eeeef1",
//   // },
//   // {
//   //   value: "  ",
//   //   label: "Cancelled",
//   //   description: "Task has been cancelled.",
//   //   Icon: XOctagon,
//   //   color: "#5f5b69",
//   //   background: "#eeeef1",
//   // },
// ];

// // Statuses that require a mandatory remark before submitting.
// const REMARK_REQUIRED_STATUSES = ["Blocked", "On Hold"]; // Blocked, On Hold

// // Terminal statuses — once a task reaches one of these, it's locked and
// // can no longer be moved to any other status from this sheet.
// const TERMINAL_STATUSES = [12, 13]; // Closed, Cancelled

// // Resolves a numeric status_id from a task object, whatever shape it comes
// // in as (numeric status_id, string status_id, or a status_name/status label
// // like "In Progress"). Returns null if it can't be determined.
// export function getStatusIdFromTask(task) {
//   if (!task) return null;

//   const rawId = task.status_id;
//   if (rawId !== undefined && rawId !== null && rawId !== "") {
//     const numeric = Number(rawId);
//     if (!Number.isNaN(numeric)) return numeric;
//   }

//   const rawLabel = (task.status_name || task.status || "").toString().trim().toLowerCase();
//   if (!rawLabel) return null;

//   const match = STATUS_OPTIONS.find((opt) => opt.label.toLowerCase() === rawLabel);
//   return match ? match.value : null;
// }

// export default function UpdateTaskStatus({ taskId, currentStatusId, onClose, onUpdated }) {
//   // Normalize whatever comes in (string, number, undefined) to a real number or null.
//   const normalizedCurrentStatusId =
//     currentStatusId !== undefined && currentStatusId !== null && !Number.isNaN(Number(currentStatusId))
//       ? Number(currentStatusId)
//       : null;

//   const [selected, setSelected] = useState(normalizedCurrentStatusId);
//   const [remark, setRemark] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   const isRemarkRequired = REMARK_REQUIRED_STATUSES.includes(selected);
//   const isLocked = TERMINAL_STATUSES.includes(normalizedCurrentStatusId);

//   const handleSubmit = async () => {
//     if (isLocked) {
//       toast.error("This task is closed and its status cannot be changed.");
//       return;
//     }
//     if (!selected) {
//       toast.error("Please select a status.");
//       return;
//     }
//     if (selected === normalizedCurrentStatusId) {
//       toast.error("Task is already in this status.");
//       return;
//     }
//     if (isRemarkRequired && !remark.trim()) {
//       toast.error("Please add a remark.");
//       return;
//     }

//     try {
//       setSubmitting(true);
//       const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

//       const payload = {
//         task_id: taskId,
//         status: selected,
//         executive_cd: userInfo.Employee_Cd,
//         remark: remark.trim(),
//       };

//       const { data } = await api.post("/update-task-status", payload);

//       if (data.error) {
//         throw new Error(data.message);
//       }

//       toast.success(data.message || "Task Status Updated Successfully.");
//       onUpdated?.(selected);
//       onClose?.();
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || err.message || "Failed to update task status."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const submitDisabled =
//     submitting ||
//     isLocked ||
//     !selected ||
//     selected === normalizedCurrentStatusId ||
//     (isRemarkRequired && !remark.trim());

//   return (
//     <div className="uts-overlay" onClick={() => !submitting && onClose?.()}>
//       {/* Responsive rules: bottom sheet on mobile with a taller usable area,
//          centered dialog on tablet/desktop. Uses dvh so mobile browser
//          address/toolbars don't eat into the visible height and push the
//          footer buttons off-screen. */}
//       <style>{`
//         .uts-overlay {
//           position: fixed;
//           inset: 0;
//           z-index: 1100;
//           display: flex;
//           align-items: flex-end;
//           justify-content: center;
//           background: rgba(13, 11, 30, .32);
//         }
//         .uts-sheet {
//           width: 100%;
//           max-width: 430px;
//           margin: 0 auto;
//           background: #fff;
//           border-radius: 23px 23px 0 0;
//           box-shadow: 0 -8px 24px rgba(0,0,0,.15);
//           display: flex;
//           flex-direction: column;
//           height: auto;
//           max-height: 95dvh;
//           overflow: hidden;
//         }
//         .uts-content {
//           flex: 1 1 auto;
//           min-height: 0;
//           overflow-y: auto;
//           -webkit-overflow-scrolling: touch;
//           padding: 12px 16px 16px;
//           display: grid;
//           gap: 10px;
//         }
//         .uts-footer {
//           flex-shrink: 0;
//           display: flex;
//           gap: 10px;
//           padding: 12px 16px;
//           padding-bottom: calc(12px + env(safe-area-inset-bottom));
//           border-top: 1px solid #e8e7eb;
//           background: #fff;
//         }

//         /* Small phones / short viewports: use nearly the full screen */
//         @media (max-width: 380px), (max-height: 700px) {
//           .uts-sheet { max-height: 98dvh; }
//         }

//         /* Tablet and up: centered dialog instead of a bottom sheet */
//         @media (min-width: 640px) {
//           .uts-overlay { align-items: center; padding: 24px; }
//           .uts-sheet {
//             border-radius: 20px;
//             max-height: 85vh;
//             box-shadow: 0 20px 48px rgba(13,11,30,.25);
//           }
//         }
//       `}</style>

//       <section
//         className="uts-sheet"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="update-status-title"
//         onClick={(event) => event.stopPropagation()}
//       >
//         <div style={styles.handle} />
//         <header style={styles.header}>
//           <h2 id="update-status-title" style={styles.title}>
//             Update Task Status
//           </h2>
//           <p style={styles.subtitle}>Select the current status of this task</p>
//         </header>

//         <div className="uts-content">
//           {isLocked && (
//             <div style={styles.lockedBanner}>
//               This task is closed and its status can no longer be changed.
//             </div>
//           )}

//           <p style={styles.label}>Status Options</p>
//           {STATUS_OPTIONS.map(({ value, label, description, Icon, color, background }) => {
//             const isSelected = selected === value;
//             const isCurrent = value === normalizedCurrentStatusId;
//             const isDisabled = submitting || isLocked || isCurrent;
//             return (
//               <button
//                 key={value}
//                 type="button"
//                 disabled={isDisabled}
//                 onClick={() => !isDisabled && setSelected(value)}
//                 style={{
//                   ...styles.option,
//                   ...(isSelected ? styles.optionSelected : {}),
//                   ...(isCurrent ? styles.optionCurrent : {}),
//                 }}
//               >
//                 <span style={{ ...styles.icon, color, background }}>
//                   <Icon size={18} />
//                 </span>
//                 <span style={styles.copy}>
//                   <strong>{label}</strong>
//                   <small>{isCurrent ? "Current status" : description}</small>
//                 </span>
//                 {isSelected && (
//                   <span style={styles.check}>
//                     <Check size={13} strokeWidth={3} />
//                   </span>
//                 )}
//               </button>
//             );
//           })}

//           <label style={styles.remarkLabel}>
//             <span>
//               Remark {isRemarkRequired && <span style={{ color: "#EF4444" }}>*</span>}
//               {!isRemarkRequired && (
//                 <span style={{ fontWeight: 500, color: "#9CA3AF" }}> (optional)</span>
//               )}
//             </span>
//             <span style={{ fontWeight: 500, color: "#9CA3AF", fontSize: 11 }}>
//               {remark.length}/200
//             </span>
//           </label>
//           <textarea
//             rows={3}
//             maxLength={200}
//             placeholder={
//               isRemarkRequired
//                 ? "Add a note about this status change..."
//                 : "Add a note about this status change (optional)..."
//             }
//             value={remark}
//             onChange={(e) => setRemark(e.target.value)}
//             disabled={submitting || isLocked}
//             style={styles.textarea}
//           />
//         </div>

//         <footer className="uts-footer">
//           <button
//             type="button"
//             style={styles.cancel}
//             disabled={submitting}
//             onClick={() => onClose?.()}
//           >
//             Cancel
//           </button>
//           <button
//             type="button"
//             style={{
//               ...styles.submit,
//               opacity: submitDisabled ? 0.6 : 1,
//               cursor: submitDisabled ? "not-allowed" : "pointer",
//             }}
//             disabled={submitDisabled}
//             onClick={handleSubmit}
//           >
//             {submitting ? "Updating..." : "Update Status"}
//           </button>
//         </footer>
//       </section>
//     </div>
//   );
// }

// const styles = {
//   handle: {
//     width: 36,
//     height: 4,
//     margin: "9px auto 7px",
//     borderRadius: 99,
//     background: "#dfe0e5",
//     flexShrink: 0,
//   },
//   header: { padding: "0 16px 12px", borderBottom: "1px solid #e8e7eb", flexShrink: 0 },
//   title: { margin: 0, color: "#171329", fontSize: 16, fontWeight: 750 },
//   subtitle: { margin: "7px 0 0", color: "#5f5b69", fontSize: 12 },
//   label: { margin: "0 0 1px", color: "#34303e", fontSize: 11, fontWeight: 750 },
//   option: {
//     width: "100%",
//     minHeight: 58,
//     boxSizing: "border-box",
//     display: "flex",
//     alignItems: "center",
//     gap: 11,
//     padding: 10,
//     textAlign: "left",
//     border: "1.5px solid #c8c7d1",
//     borderRadius: 13,
//     background: "#fff",
//     color: "#282432",
//     cursor: "pointer",
//   },
//   optionSelected: { borderColor: "#2F00AC", background: "#dfe0ff" },
//   optionCurrent: {
//     borderColor: "#dfe0e5",
//     background: "#f5f5f7",
//     cursor: "not-allowed",
//     opacity: 0.7,
//   },
//   lockedBanner: {
//     display: "flex",
//     alignItems: "center",
//     gap: 8,
//     background: "#fef2f2",
//     border: "1px solid #fecaca",
//     borderRadius: 10,
//     padding: "10px 12px",
//     fontSize: 12,
//     color: "#991b1b",
//     fontWeight: 600,
//     marginBottom: 4,
//   },
//   icon: {
//     width: 31,
//     height: 31,
//     display: "grid",
//     placeItems: "center",
//     borderRadius: "50%",
//     flexShrink: 0,
//   },
//   copy: { display: "grid", gap: 3, fontSize: 12 },
//   check: {
//     width: 18,
//     height: 18,
//     marginLeft: "auto",
//     display: "grid",
//     placeItems: "center",
//     borderRadius: "50%",
//     color: "#fff",
//     background: "#2F00AC",
//     flexShrink: 0,
//   },
//   remarkLabel: {
//     fontSize: 12,
//     fontWeight: 700,
//     marginTop: 8,
//     display: "flex",
//     justifyContent: "space-between",
//     color: "#374151",
//   },
//   textarea: {
//     width: "100%",
//     resize: "none",
//     border: "1px solid #E5E7EB",
//     borderRadius: 12,
//     padding: "10px 12px",
//     fontSize: 13,
//     fontFamily: "inherit",
//     color: "#1F2937",
//     outline: "none",
//     boxSizing: "border-box",
//   },
//   cancel: {
//     flex: 1,
//     height: 35,
//     border: "1px solid #8f8c9b",
//     borderRadius: 9,
//     background: "#fff",
//     fontSize: 11,
//     cursor: "pointer",
//   },
//   submit: {
//     flex: 1,
//     height: 35,
//     border: 0,
//     borderRadius: 9,
//     background: "linear-gradient(135deg,#130046 0%,#2F00AC 100%)",
//     color: "#fff",
//     fontSize: 11,
//     fontWeight: 700,
//   },
// };



























import { useState } from "react";
import {
  Check,
  LoaderCircle,
  Ban,
  PauseCircle,
  CheckCircle2,
  RotateCcw,
  CheckCheck,
  XCircle,
  Lock,
  XOctagon,
  UploadCloud,
} from "lucide-react";
import api from "../../data/api";
import toast from "react-hot-toast";

// Master status list — matches backend status_id values exactly.
const STATUS_OPTIONS_BASE = [
  {
    value: "In Progress",
    label: "In Progress",
    description: "Work has started and currently ongoing.",
    Icon: LoaderCircle,
    color: "#187fd3",
    background: "#e8f5ff",
  },
  {
    value: "On Hold",
    label: "On Hold",
    description: "Temporarily paused.",
    Icon: PauseCircle,
    color: "#c58a00",
    background: "#fff3cc",
  },
  {
    value: "Blocked",
    label: "Blocked",
    description: "Can't continue due to dependency / issue.",
    Icon: Ban,
    color: "#dc2626",
    background: "#fde3e3",
  },
  {
    value: "Submitted for Review",
    label: "Submitted for Review",
    description: "Task is completed and awaiting review.",
    Icon: CheckCircle2,
    color: "#18a84a",
    background: "#e5ffe9",
  },
  {
    value: "Completed",
    label: "Completed",
    description: "Task is completed .",
    Icon: CheckCheck,
    color: "#18a84a",
    background: "#e5ffe9",
  },
  // {
  //   value: "Under Review",
  //   label: "Under Review",
  //   description: "Under Review.",
  //   Icon: LoaderCircle,
  //   color: "#187fd3",
  //   background: "#e8f5ff",
  // },
  // {
  //   value: "Rework Required",
  //   label: "Rework Required",
  //   description: "Reviewer requested changes.",
  //   Icon: RotateCcw,
  //   color: "#c2540a",
  //   background: "#ffedd9",
  // },
  // {
  //   value: "Approved",
  //   label: "Approved",
  //   description: "Reviewed and approved.",
  //   Icon: CheckCheck,
  //   color: "#18a84a",
  //   background: "#e5ffe9",
  // },
  // {
  //   value: "Rejected",
  //   label: "Rejected",
  //   description: "Reviewed and rejected.",
  //   Icon: XCircle,
  //   color: "#dc2626",
  //   background: "#fde3e3",
  // },
  // {
  //   value: "Closed",
  //   label: "Closed",
  //   description: "Task is closed.",
  //   Icon: Lock,
  //   color: "#5f5b69",
  //   background: "#eeeef1",
  // },
  // {
  //   value: "  ",
  //   label: "Cancelled",
  //   description: "Task has been cancelled.",
  //   Icon: XOctagon,
  //   color: "#5f5b69",
  //   background: "#eeeef1",
  // },
];

// Statuses that require a mandatory remark before submitting.
const REMARK_REQUIRED_STATUSES = ["Blocked", "On Hold"];

// Statuses that require proof to already be uploaded before they can be
// submitted, when the task itself has proof_required == 1.
const PROOF_GATED_STATUSES = ["Submitted for Review", "Completed"];

// Terminal statuses — once a task reaches one of these, it's locked and
// can no longer be moved to any other status from this sheet.
const TERMINAL_STATUSES = [12, 13]; // Closed, Cancelled

// Builds the visible option list based on whether this task requires
// approval. When approval is required, "Submitted for Review" is hidden
// and "Completed" is the path forward is NOT shown directly — approval
// flows go through review first, so instead we hide "Completed" and
// keep "Submitted for Review" as the forward step. When approval is
// NOT required, the task can be marked "Completed" directly, so
// "Submitted for Review" is hidden instead.
//
// Per spec:
//   is_approval_required == 1  -> hide "Submitted for Review", show "Completed"
//   is_approval_required == 0  -> show "Submitted for Review", hide "Completed"
function getStatusOptions(isApprovalRequired) {
  return STATUS_OPTIONS_BASE.filter((opt) => {
    if (opt.value === "Submitted for Review") return isApprovalRequired;
    if (opt.value === "Completed") return !isApprovalRequired;
    return true;
  });
}

// Resolves a status value from a task object, whatever shape it comes
// in as (numeric status_id, string status_id, or a status_name/status label
// like "In Progress"). Returns null if it can't be determined.
export function getStatusIdFromTask(task) {
  if (!task) return null;

  const rawId = task.status_id;
  if (rawId !== undefined && rawId !== null && rawId !== "") {
    return rawId;
  }

  const rawLabel = (task.status_name || task.status || "").toString().trim().toLowerCase();
  if (!rawLabel) return null;

  const match = STATUS_OPTIONS_BASE.find((opt) => opt.label.toLowerCase() === rawLabel);
  return match ? match.value : null;
}

export default function UpdateTaskStatus({
  taskId,
  currentStatusId,
  isApprovalRequired = false,
  proofRequired = false,
  isProofUploaded = false,
  onClose,
  onUpdated,
  onRequireProof,
}) {
  // Normalize whatever comes in — keep as-is; STATUS_OPTIONS values are
  // strings ("In Progress", "On Hold", ...), so comparisons stay string-based.
  const normalizedCurrentStatusId =
    currentStatusId !== undefined && currentStatusId !== null && currentStatusId !== ""
      ? currentStatusId
      : null;

  const visibleOptions = getStatusOptions(isApprovalRequired);

  const [selected, setSelected] = useState(normalizedCurrentStatusId);
  const [remark, setRemark] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isRemarkRequired = REMARK_REQUIRED_STATUSES.includes(selected);
  const isProofGated = proofRequired && PROOF_GATED_STATUSES.includes(selected);
  const isLocked = TERMINAL_STATUSES.includes(normalizedCurrentStatusId);

  const handleSubmit = async () => {
    if (isLocked) {
      toast.error("This task is closed and its status cannot be changed.");
      return;
    }
    if (!selected) {
      toast.error("Please select a status.");
      return;
    }
    if (selected === normalizedCurrentStatusId) {
      toast.error("Task is already in this status.");
      return;
    }
    if (isRemarkRequired && !remark.trim()) {
      toast.error("Please add a remark.");
      return;
    }

    // Proof gate: this status requires proof, and none has been uploaded
    // yet — block the status change and send the user to upload proof
    // instead of hitting the API.
    if (isProofGated && !isProofUploaded) {
      toast.error("Please upload proof before updating this status.");
      onRequireProof?.(selected);
      return;
    }

    try {
      setSubmitting(true);
      const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

      const payload = {
        task_id: taskId,
        status: selected,
        executive_cd: userInfo.Employee_Cd,
        remark: remark.trim(),
      };

      const { data } = await api.post("/update-task-status", payload);

      if (data.error) {
        throw new Error(data.message);
      }

      toast.success(data.message || "Task Status Updated Successfully.");
      onUpdated?.(selected);
      onClose?.();
    } catch (err) {
      toast.error(
        err.response?.data?.message || err.message || "Failed to update task status."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const submitDisabled =
    submitting ||
    isLocked ||
    !selected ||
    selected === normalizedCurrentStatusId ||
    (isRemarkRequired && !remark.trim());

  return (
    <div className="uts-overlay" onClick={() => !submitting && onClose?.()}>
      {/* Responsive rules: bottom sheet on mobile with a taller usable area,
         centered dialog on tablet/desktop. Uses dvh so mobile browser
         address/toolbars don't eat into the visible height and push the
         footer buttons off-screen. */}
      <style>{`
        .uts-overlay {
          position: fixed;
          inset: 0;
          z-index: 1100;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          background: rgba(13, 11, 30, .32);
        }
        .uts-sheet {
          width: 100%;
          max-width: 430px;
          margin: 0 auto;
          background: #fff;
          border-radius: 23px 23px 0 0;
          box-shadow: 0 -8px 24px rgba(0,0,0,.15);
          display: flex;
          flex-direction: column;
          height: auto;
          max-height: 95dvh;
          overflow: hidden;
        }
        .uts-content {
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          padding: 12px 16px 16px;
          display: grid;
          gap: 10px;
        }
        .uts-footer {
          flex-shrink: 0;
          display: flex;
          gap: 10px;
          padding: 12px 16px;
          padding-bottom: calc(12px + env(safe-area-inset-bottom));
          border-top: 1px solid #e8e7eb;
          background: #fff;
        }

        /* Small phones / short viewports: use nearly the full screen */
        @media (max-width: 380px), (max-height: 700px) {
          .uts-sheet { max-height: 98dvh; }
        }

        /* Tablet and up: centered dialog instead of a bottom sheet */
        @media (min-width: 640px) {
          .uts-overlay { align-items: center; padding: 24px; }
          .uts-sheet {
            border-radius: 20px;
            max-height: 85vh;
            box-shadow: 0 20px 48px rgba(13,11,30,.25);
          }
        }
      `}</style>

      <section
        className="uts-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-status-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div style={styles.handle} />
        <header style={styles.header}>
          <h2 id="update-status-title" style={styles.title}>
            Update Task Status
          </h2>
          <p style={styles.subtitle}>Select the current status of this task</p>
        </header>

        <div className="uts-content">
          {isLocked && (
            <div style={styles.lockedBanner}>
              This task is closed and its status can no longer be changed.
            </div>
          )}

          <p style={styles.label}>Status Options</p>
          {visibleOptions.map(({ value, label, description, Icon, color, background }) => {
            const isSelected = selected === value;
            const isCurrent = value === normalizedCurrentStatusId;
            const isDisabled = submitting || isLocked || isCurrent;
            return (
              <button
                key={value}
                type="button"
                disabled={isDisabled}
                onClick={() => !isDisabled && setSelected(value)}
                style={{
                  ...styles.option,
                  ...(isSelected ? styles.optionSelected : {}),
                  ...(isCurrent ? styles.optionCurrent : {}),
                }}
              >
                <span style={{ ...styles.icon, color, background }}>
                  <Icon size={18} />
                </span>
                <span style={styles.copy}>
                  <strong>{label}</strong>
                  <small>{isCurrent ? "Current status" : description}</small>
                </span>
                {isSelected && (
                  <span style={styles.check}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}

          {isProofGated && !isProofUploaded && (
            <div style={styles.proofBanner}>
              <UploadCloud size={16} color="#9A3412" style={{ flexShrink: 0 }} />
              <span>
                Proof is required for this task. Tap <strong>Update Status</strong> to be taken
                to the upload screen.
              </span>
            </div>
          )}

          <label style={styles.remarkLabel}>
            <span>
              Remark {isRemarkRequired && <span style={{ color: "#EF4444" }}>*</span>}
              {!isRemarkRequired && (
                <span style={{ fontWeight: 500, color: "#9CA3AF" }}> (optional)</span>
              )}
            </span>
            <span style={{ fontWeight: 500, color: "#9CA3AF", fontSize: 11 }}>
              {remark.length}/200
            </span>
          </label>
          <textarea
            rows={3}
            maxLength={200}
            placeholder={
              isRemarkRequired
                ? "Add a note about this status change..."
                : "Add a note about this status change (optional)..."
            }
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            disabled={submitting || isLocked}
            style={styles.textarea}
          />
        </div>

        <footer className="uts-footer">
          <button
            type="button"
            style={styles.cancel}
            disabled={submitting}
            onClick={() => onClose?.()}
          >
            Cancel
          </button>
          <button
            type="button"
            style={{
              ...styles.submit,
              opacity: submitDisabled ? 0.6 : 1,
              cursor: submitDisabled ? "not-allowed" : "pointer",
            }}
            disabled={submitDisabled}
            onClick={handleSubmit}
          >
            {submitting ? "Updating..." : "Update Status"}
          </button>
        </footer>
      </section>
    </div>
  );
}

const styles = {
  handle: {
    width: 36,
    height: 4,
    margin: "9px auto 7px",
    borderRadius: 99,
    background: "#dfe0e5",
    flexShrink: 0,
  },
  header: { padding: "0 16px 12px", borderBottom: "1px solid #e8e7eb", flexShrink: 0 },
  title: { margin: 0, color: "#171329", fontSize: 16, fontWeight: 750 },
  subtitle: { margin: "7px 0 0", color: "#5f5b69", fontSize: 12 },
  label: { margin: "0 0 1px", color: "#34303e", fontSize: 11, fontWeight: 750 },
  option: {
    width: "100%",
    minHeight: 58,
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 11,
    padding: 10,
    textAlign: "left",
    border: "1.5px solid #c8c7d1",
    borderRadius: 13,
    background: "#fff",
    color: "#282432",
    cursor: "pointer",
  },
  optionSelected: { borderColor: "#2F00AC", background: "#dfe0ff" },
  optionCurrent: {
    borderColor: "#dfe0e5",
    background: "#f5f5f7",
    cursor: "not-allowed",
    opacity: 0.7,
  },
  lockedBanner: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: 10,
    padding: "10px 12px",
    fontSize: 12,
    color: "#991b1b",
    fontWeight: 600,
    marginBottom: 4,
  },
  proofBanner: {
    display: "flex",
    alignItems: "flex-start",
    gap: 8,
    background: "#FFF7ED",
    border: "1px solid #FED7AA",
    borderRadius: 10,
    padding: "10px 12px",
    fontSize: 11.5,
    lineHeight: 1.5,
    color: "#9A3412",
    marginTop: 2,
  },
  icon: {
    width: 31,
    height: 31,
    display: "grid",
    placeItems: "center",
    borderRadius: "50%",
    flexShrink: 0,
  },
  copy: { display: "grid", gap: 3, fontSize: 12 },
  check: {
    width: 18,
    height: 18,
    marginLeft: "auto",
    display: "grid",
    placeItems: "center",
    borderRadius: "50%",
    color: "#fff",
    background: "#2F00AC",
    flexShrink: 0,
  },
  remarkLabel: {
    fontSize: 12,
    fontWeight: 700,
    marginTop: 8,
    display: "flex",
    justifyContent: "space-between",
    color: "#374151",
  },
  textarea: {
    width: "100%",
    resize: "none",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    padding: "10px 12px",
    fontSize: 13,
    fontFamily: "inherit",
    color: "#1F2937",
    outline: "none",
    boxSizing: "border-box",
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
    background: "linear-gradient(135deg,#130046 0%,#2F00AC 100%)",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
  },
};