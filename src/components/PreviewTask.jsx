import { useState } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import {
  Info, Users, Calendar, Settings, Paperclip, ArrowRight,
  CheckCircle2, FileText, Table2, Image as ImageIcon, Building2,
  Link as LinkIcon, GitBranch,
} from 'lucide-react';
import TopBar from './TopBar';
import toast from "react-hot-toast";
import ImagePreviewModal from '../components/Imagepreviewmodal';
import api from '../data/api';

const priorityColor = {
  Critical: 'var(--color-danger)',
  High: 'var(--color-danger)',
  Medium: 'var(--color-warning)',
  Low: 'var(--color-success)',
};

function getInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/);
  const first = parts[0]?.[0] || '';
  const second = parts[1]?.[0] || '';
  return (first + second).toUpperCase();
}

function getFileIcon(filename = '') {
  const ext = filename.split('.').pop().toLowerCase();
  if (['xlsx', 'xls', 'csv'].includes(ext)) return Table2;
  if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return ImageIcon;
  return FileText;
}

function getAttachmentName(file) {
  return file.name || (file.file_url ? file.file_url.split("/").pop() : 'Attachment');
}

function getFileKind(file) {
  const name = file?.name || file?.file_url || '';
  const type = file?.type || '';

  if (type.startsWith('image/') || /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(name)) {
    return 'image';
  }
  if (type.startsWith('video/') || /\.(mp4|webm|mov|avi|mkv)$/i.test(name)) {
    return 'video';
  }
  if (type === 'application/pdf' || /\.pdf$/i.test(name)) {
    return 'pdf';
  }
  return 'other';
}

function calcRequiredDays(start, due) {
  if (!start || !due) return 1;
  const diff = Math.round((new Date(due) - new Date(start)) / (1000 * 60 * 60 * 24)) + 1;
  return diff > 0 ? diff : 1;
}

export default function PreviewTask() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const d = state?.draft || {};

  console.log("Preview Draft:", d);
  console.log("Reference Links:", d?.referenceLinks);

  const priority = d.priority || '';
  const primaryAssignees = d.primaryAssignees || [];
  const reviewers = d.reviewers || [];
  const leadAssignee = primaryAssignees[0];
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

    const displayAssignees = d.selfAssign
      ? [userInfo]
      : primaryAssignees;

    const displayLeadAssignee = displayAssignees[0];
  const attachments = d.attachments || [];
  const referenceLinks = d.referenceLinks || [];

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewKind, setPreviewKind] = useState('image');
  const [previewName, setPreviewName] = useState('');

  function openImagePreview(file) {
    const kind = getFileKind(file);
    setPreviewKind(kind);

    if (file.file_url) {
      setPreviewUrl(file.file_url);
      setPreviewName(file.file_url.split('/').pop());
      return;
    }

    setPreviewUrl(URL.createObjectURL(file));
    setPreviewName(file.name);
  }

  function closeImagePreview() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  }

  // Navigate back carrying the current draft state
  function handleBack() {
   navigate("/create-task", {
      state: {
        draft: d,
        editMode: d.editMode,
        taskId: d.taskId,
      },
    });
  }

 async function handleCreate() {

  setSubmitting(true);
  setError(null);

  try {

    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    const evenShare = primaryAssignees.length
      ? +(100 / primaryAssignees.length).toFixed(2)
      : 0;

    const assigneePayload = d.selfAssign
      ? [
          {
            executive_id: Number(userInfo.Employee_Cd),
            assignment_type: "Primary",
            individual_due_date: d.dueDate ? `${d.dueDate} 18:00:00` : "",
            contribution_percentage: 100,
          },
        ]
      : [
          ...primaryAssignees.map((e) => ({
            executive_id: Number(e.Employee_Cd),
            assignment_type: "Primary",
            individual_due_date: d.dueDate ? `${d.dueDate} 18:00:00` : "",
            contribution_percentage: evenShare,
          })),
          ...reviewers.map((e) => ({
            executive_id: Number(e.Employee_Cd),
            assignment_type: "Reviewer",
            individual_due_date: d.dueDate ? `${d.dueDate} 18:00:00` : "",
            contribution_percentage: 0,
          })),
        ];

    const formData = new FormData();

    formData.append("operation", d.editMode ? "edit" : "add");

    // Only relevant when creating a subtask under a parent task; no UI exists
    // for this yet, so it is left blank unless already present on the draft.
    formData.append("parent_task_id", d.parentTaskId || "");

    if (d.editMode) {
      formData.append("task_id", d.taskId);
    }

    formData.append("executive_id", userInfo?.Employee_Cd);
    formData.append("task_title", d.title || "");
    formData.append("task_type", d.taskTypeCd || "");
    formData.append("task_description", d.description || "");

    // Role dropdown -> role_dep_cd
    formData.append("role_dep_cd", d.departmentCd || "");

    formData.append("task_category_id", "");

    formData.append("priority", d.DID || "");
    formData.append(
      "status",
      (d.selfAssign || primaryAssignees.length > 0) ? "Assigned" : "Draft"
    );

    // formData.append(
    //   "required_days",
    //   d.requiredDays ?? calcRequiredDays(d.startDate, d.dueDate)
    // );

    formData.append("start_date", d.startDate || "");
    formData.append("target_date", d.dueDate || "");

    formData.append("estimate_hrs", d.hours ?? "");
    formData.append("required_days", d.days ?? "");

    // Actual/completion fields — only populated once the task has actually
    // started/finished; left blank on create, wire up for edit-mode as needed.
    formData.append("act_start_date", d.actStartDate || "");
    formData.append("act_due_date", d.actDueDate || "");
    formData.append("actual_hrs", d.actualHrs || "");
    formData.append("actual_days", d.actualDays || "");

    // NOTE: start_time/end_time (daily working window) have no UI yet.
    // Defaulting to blank — add a time-picker field if these need to be
    // set from Create Task.
    formData.append("start_time", d.startTime || "");
    formData.append("end_time", d.endTime || "");

    formData.append("client_category", d.clientCategoryName || d.clientCategory || "");
    formData.append("client_id", d.client || "");
    formData.append("project_id", d.project || "");

    // Visible to Department -> department_cd + task_visibility
    formData.append("department_cd", d.visibilityDepartmentCd || "");
    formData.append("task_visibility", d.visibleToDepartment ? "Department" : "Private");

    // Flags
    formData.append("proof_required", d.proofRequired ? 1 : 0);
    formData.append("is_approval_required", d.approvalRequired ? 1 : 0);
    formData.append("is_template", d.saveAsTemplate ? 1 : 0);
    formData.append("is_recurring", d.taskMode === "recurring" ? 1 : 0);
    formData.append("assigned_self", d.selfAssign ? 1 : 0);

    // Dependency
    formData.append("dependency_required", d.dependencyRequired ? 1 : 0);
    formData.append("dependency_task_id", d.dependencyTaskId || "");

    // Assignees — sent as a single JSON array, e.g.:
    // [{"executive_id":102,"assignment_type":"Primary","individual_due_date":"2026-08-09 18:00:00","contribution_percentage":70}, ...]
    formData.append("assignees", JSON.stringify(assigneePayload));

    // Reference links (multiple)
   formData.append(
      "external_link",
      JSON.stringify(d.referenceLinks || [])
    );

    // Attachments
    attachments.forEach((file) => {
      formData.append("attachments[]", file);
    });

    // Debug
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    const { data: body } = await api.post("task-details", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log(body);

    if (body?.error || body?.status === false) {
      throw new Error(body?.message || "Failed to create task");
    }

    toast.success(body.message || "Task created successfully!");

    setTimeout(() => {
      navigate("/dashboard", { replace: true });
    }, 800);

  } catch (err) {
    console.error(err);

    const message =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      "Failed to create task";

    toast.error(message);
    setError(message);
  } finally {
    setSubmitting(false);
  }
}

  return (
    <div className="scroll-area">
      <style>{`
        @media (min-width: 768px) {
          .form-footer {
            position: sticky;
            bottom: 0;
            background: var(--color-bg, #fff);
            padding: 16px;
            margin: 0 -16px -16px;
            box-shadow: 0 -6px 16px rgba(15, 10, 30, 0.08);
            z-index: 5;
          }
        }
      `}</style>

      <TopBar
        variant="centered"
        title="Preview Task"
        onBack={handleBack}
      />

      <div className="section-card">
        <div className="section-card-head"><Info size={16} /> Basic Info</div>
        <div>
          <div className="preview-field-label">Task Name</div>
          <div className="preview-field-value">{d.title || '—'}</div>
        </div>
        <div>
          <div className="preview-field-label">Description</div>
          <div className="preview-field-value muted">{d.description || '—'}</div>
        </div>
        <div>
          <div className="preview-field-label">Priority</div>
          <span
            className="priority-inline"
            style={{ color: priorityColor[priority] || 'var(--color-ink-soft)' }}
          >
            {priority || '—'}
          </span>
        </div>
      </div>

      <div className="section-card">
        <div className="section-card-head"><Building2 size={16} /> Detail</div>
        <div>
          <div className="preview-field-label">Task Type</div>
          <div className="preview-field-value muted">{d.taskType || '—'}</div>
        </div>
        <div>
          <div className="preview-field-label">Client Category</div>
          <div className="preview-field-value muted">{d.clientCategoryName || '—'}</div>
        </div>
        <div>
          <div className="preview-field-label">Client</div>
          <div className="preview-field-value muted">{d.clientName || '—'}</div>
        </div>
        <div>
          <div className="preview-field-label">Project</div>
          <div className="preview-field-value muted">{d.projectName || '—'}</div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-card-head"><Users size={16} /> Assignment</div>
        <div>
          <div className="preview-field-label">Lead Assignee</div>
          {displayLeadAssignee ? (
              <div className="assign-block" style={{ marginBottom: 0 }}>
                <div className="mini-avatar" style={{ margin: 0, width: 30, height: 30 }}>
                  {getInitials(displayLeadAssignee.EmployeeName)}
                </div>
                <span className="preview-field-value">
                  {displayLeadAssignee.EmployeeName}
                </span>
              </div>
            ) : (
            <div className="preview-field-value muted">—</div>
          )}
        </div>
        <div>
          <div className="preview-field-label">Department</div>
          <div className="preview-field-value muted">{d.department || '—'}</div>
        </div>
        <div>
          <div className="preview-field-label">Visible to Department</div>
          <div className="config-row" style={{ padding: 0 }}>
            <CheckCircle2
              size={18}
              color={d.visibleToDepartment ? "var(--color-primary)" : "var(--color-border)"}
            />
            {d.visibleToDepartment && (
              <span className="preview-field-value muted" style={{ marginLeft: 8 }}>
                {d.visibilityDepartment || '—'}
              </span>
            )}
          </div>
        </div>
        <div>
          <div className="preview-field-label">Assign To</div>
         {displayAssignees.length > 0 ? (
              <div className="avatar-stack">
                {displayAssignees.map((e) => (
                  <div className="mini-avatar" key={e.Employee_Cd}>
                    {getInitials(e.EmployeeName)}
                  </div>
                ))}
              </div>
            ) : (
            <div className="preview-field-value muted">—</div>
          )}
        </div>
        <div>
          <div className="preview-field-label">Reviewer</div>
          {reviewers.length > 0 ? (
            <div className="avatar-stack">
              {reviewers.map((e) => (
                <div className="mini-avatar" key={e.Employee_Cd}>{getInitials(e.EmployeeName)}</div>
              ))}
            </div>
          ) : (
            <div className="preview-field-value muted">—</div>
          )}
        </div>
      </div>

      <div className="section-card">
        <div className="section-card-head"><Calendar size={16} /> Schedule</div>
        <div className="schedule-range">
          <div>
            <div className="preview-field-label">Start Date</div>
            <div className="preview-field-value">{d.startDate || '—'}</div>
          </div>
          <ArrowRight size={16} className="schedule-arrow" />
          <div style={{ textAlign: 'right' }}>
            <div className="preview-field-label">Due Date</div>
            <div className="preview-field-value">{d.dueDate || '—'}</div>
          </div>
        </div>
        <div className="schedule-range">
          <div>
            <div className="preview-field-label">Estimated Hours</div>
            <div className="preview-field-value muted">{d.hours ? `${d.hours} Hours` : '—'}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="preview-field-label">Estimated Days</div>
            <div className="preview-field-value muted">{d.days ? `${d.days} Days` : '—'}</div>
          </div>
        </div>
      </div>

     <div className="section-card">
        <div className="section-card-head">
          <Settings size={16} /> Task Setting
        </div>

        <div className="config-row">
          <span className="preview-field-value muted" style={{ fontWeight: 600 }}>
            Self Assign
          </span>
          <CheckCircle2
            size={18}
            color={d.selfAssign ? "var(--color-primary)" : "var(--color-border)"}
          />
        </div>

        <div className="config-row">
          <span className="preview-field-value muted" style={{ fontWeight: 600 }}>
            Save as Template
          </span>
          <CheckCircle2
            size={18}
            color={d.saveAsTemplate ? "var(--color-primary)" : "var(--color-border)"}
          />
        </div>

        <div className="config-row">
          <span className="preview-field-value muted" style={{ fontWeight: 600 }}>
            Proof Required
          </span>
          <CheckCircle2
            size={18}
            color={d.proofRequired ? "var(--color-primary)" : "var(--color-border)"}
          />
        </div>

        <div className="config-row">
          <span className="preview-field-value muted" style={{ fontWeight: 600 }}>
            Approval Required
          </span>
          <CheckCircle2
            size={18}
            color={d.approvalRequired ? "var(--color-primary)" : "var(--color-border)"}
          />
        </div>

        <div className="config-row">
          <span className="preview-field-value muted" style={{ fontWeight: 600 }}>
            Dependency Required
          </span>
          <CheckCircle2
            size={18}
            color={d.dependencyRequired ? "var(--color-primary)" : "var(--color-border)"}
          />
        </div>

        {d.dependencyRequired && (
          <div>
            <div className="preview-field-label">
              <GitBranch size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Dependency Task
            </div>
            <div className="preview-field-value muted">{d.dependencyTask || '—'}</div>
          </div>
        )}
      </div>

      <div className="section-card">
        <div className="section-card-head"><Paperclip size={16} /> Additional Info</div>

        <div>
          <div className="preview-field-label">Reference Links</div>
          {referenceLinks.length > 0 ? (
            <div className="chip-row" style={{ flexWrap: 'wrap' }}>
              {referenceLinks.map((link, idx) => (
                <a
                  className="doc-chip"
                  key={`${link}-${idx}`}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'inherit', textDecoration: 'none', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                >
                  <LinkIcon size={13} /> {link}
                </a>
              ))}
            </div>
          ) : (
            <div className="preview-field-value muted">No reference links added</div>
          )}
        </div>

        <div>
          <div className="preview-field-label">Attached Documents</div>
          {attachments.length > 0 ? (
            <div className="chip-row" style={{ flexWrap: 'wrap' }}>
              {attachments.map((file, idx) => {
                const name = getAttachmentName(file);
                const Icon = getFileIcon(name);
                const clickable = getFileKind(file) !== 'other';  
                return (
                  <span
                    className="doc-chip"
                    key={`${name}-${idx}`}
                    onClick={() => openImagePreview(file)}
                    style={{ cursor: clickable ? 'pointer' : 'default' }}
                  >
                    <Icon size={13} /> {name}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="preview-field-value muted">No documents attached</div>
          )}
        </div>
      </div>

      {/* {error && (
        <div
          className="section-card"
          style={{ color: 'var(--color-danger)', fontSize: 13, fontWeight: 500 }}
        >
          {error}
        </div>
      )} */}

      <div className="form-footer">
        <button className="btn btn-outline" onClick={handleBack} disabled={submitting}>
          Back
        </button>
        <button
          className="btn btn-primary"
          onClick={handleCreate}
          style={{
            background: 'linear-gradient(100.61deg, #130046 4.11%, #2F00AC 100.91%)',
            border: 'none',
            color: '#fff',
            boxShadow: '0 8px 20px rgba(47, 0, 172, 0.22)',
          }}
          disabled={submitting}
        >
          {submitting
            ? d.editMode
              ? "Updating..."
              : "Creating..."
            : d.editMode
              ? "Update"
              : "Create"}
        </button>
      </div>

      {previewUrl && (
        <ImagePreviewModal
          src={previewUrl}
          alt="Attachment preview"
          kind={previewKind}
          fileName={previewName}
          onClose={closeImagePreview}
        />
      )}
    </div>
  );
}