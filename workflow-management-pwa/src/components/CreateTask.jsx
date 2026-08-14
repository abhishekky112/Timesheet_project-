import { useState, useEffect, useMemo, useRef } from 'react';
import { Plus, ChevronDown, Minus, X, Search, Check, FileText, Link as LinkIcon } from 'lucide-react';
import Select from 'react-select';
import TopBar from './TopBar';
import toast from 'react-hot-toast';
import ImagePreviewModal from '../components/Imagepreviewmodal';
import api from '../data/api';
import { useNavigate, useLocation } from "react-router-dom";


// ---------------------------------------------------------------------------
// API HELPERS
// ---------------------------------------------------------------------------

async function fetchClientCatDropdown(payload) {
  const { data: body } = await api.post('get-client-cat-dd', payload);
  if (!body?.status) {
    throw new Error('Failed to load dropdown data');
  }
  return body.data ?? [];
}

async function fetchTicketDropdown(payload) {
  const { data: body } = await api.post('get-ticket-dropdown', payload);
  if (body?.error) {
    throw new Error('Failed to load dropdown data');
  }
  return body.data ?? [];
}

async function fetchDepartmentDropdown() {
  const { data: body } = await api.post('get-dept-dd');
  if (!body?.status) {
    throw new Error('Failed to load department data');
  }
  return body.data ?? [];
}

async function fetchDropdownBundle() {
  const { data: body } = await api.post('get-dropdown-data');
  if (!body?.status) {
    throw new Error('Failed to load dropdown data');
  }
  return body.data ?? {};
}

// NOTE: Assumed endpoint name for the "Dependency Task" dropdown — there was
// no existing API for this in the codebase. Rename to match your backend route.
async function fetchDependencyTaskDropdown(payload) {
  const { data: body } = await api.post('get-task-dropdown', payload);
  if (!body?.status) {
    throw new Error('Failed to load dependency task data');
  }
  return body.data ?? [];
}

// react-select styling matching the app's field look
const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 12,
    borderColor: state.isFocused ? 'var(--color-primary)' : 'var(--color-border)',
    boxShadow: 'none',
    '&:hover': { borderColor: 'var(--color-primary)' },
  }),
  placeholder: (base) => ({ ...base, color: 'var(--color-ink-soft)' }),
  singleValue: (base) => ({ ...base, color: 'var(--color-ink)' }),
  menu: (base) => ({ ...base, zIndex: 20 }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? 'var(--color-primary)'
      : state.isFocused
      ? 'var(--color-primary-soft, #f2eefe)'
      : 'transparent',
    color: state.isSelected ? '#fff' : 'var(--color-ink)',
  }),
};

// --- Employee display helpers -----------------------------------------------

function getEmployeeImage(emp) {
  return emp?.ProfileImage || emp?.Photo || emp?.Image || emp?.EmployeeImage || emp?.avatar || null;
}

function getFirstName(fullName = '') {
  const first = fullName.trim().split(/\s+/)[0] || '';
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}

function getInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/);
  const first = parts[0]?.[0] || '';
  const second = parts[1]?.[0] || '';
  return (first + second).toUpperCase();
}

function calcRequiredDays(start, due) {
  if (!start || !due) return 1;
  const diff = Math.round((new Date(due) - new Date(start)) / (1000 * 60 * 60 * 24)) + 1;
  return diff > 0 ? diff : 1;
}

function getTodayStr() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// function isImageFile(file) {
//   if (file?.type) {
//     return file.type.startsWith("image/");
//   }

//   if (file?.file_url) {
//     return /\.(jpg|jpeg|png|gif|webp)$/i.test(file.file_url);
//   }

//   return false;
// }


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


// Very light URL sanity check for the reference-link input
function isLikelyUrl(value) {
  if (!value) return false;
  return /^https?:\/\/.+/i.test(value.trim());
}

// --- Assignee avatar --------------------------------------------------------

function AssigneeAvatar({ employee, size = 44 }) {
  const imageUrl = getEmployeeImage(employee);
  const style = { width: size, height: size };

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={employee.EmployeeName}
        className="assignee-photo"
        style={{ ...style, objectFit: 'cover', borderRadius: '50%' }}
      />
    );
  }

  return (
    <div className="assignee-photo" style={style}>
      {getInitials(employee.EmployeeName)}
    </div>
  );
}

// --- Employee picker modal --------------------------------------------------

function EmployeePickerModal({ title, executives, loading, selectedIds, onToggle, onClearAll, onClose }) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return executives;

    return executives.filter((e) =>
      e.EmployeeName?.toLowerCase().includes(q)
    );
  }, [executives, search]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 10, 30, 0.45)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '20px 20px 0 0',
          width: '100%',
          maxWidth: 480,
          maxHeight: '75vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <span style={{ fontWeight: 600 }}>{title}</span>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: 12 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              border: '1px solid var(--color-border)',
              borderRadius: 10,
              padding: '8px 12px',
            }}
          >
            <Search size={16} style={{ color: 'var(--color-ink-soft)' }} />
            <input
              autoFocus
              placeholder="Search employees"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ border: 'none', outline: 'none', flex: 1, fontSize: 14 }}
            />
          </div>
        </div>

        <div style={{ overflowY: 'auto', padding: '0 12px 12px' }}>
          {loading && <div style={{ padding: 16, textAlign: 'center' }}>Loading employees...</div>}

          {!loading && filtered.length === 0 && (
            <div style={{ padding: 16, textAlign: 'center', color: 'var(--color-ink-soft)' }}>
              No employees found
            </div>
          )}

          {!loading &&
            filtered.map((emp) => {
              const isSelected = selectedIds.includes(emp.Employee_Cd);
              return (
                <button
                  key={emp.Employee_Cd}
                  type="button"
                  onClick={() => onToggle(emp)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 8px',
                    background: 'none',
                    border: 'none',
                    borderRadius: 10,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <AssigneeAvatar employee={emp} size={36} />
                  <span style={{ flex: 1, fontSize: 14 }}>{emp.EmployeeName}</span>
                  <span
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      border: `1.5px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      background: isSelected ? 'var(--color-primary)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isSelected && <Check size={13} color="#fff" />}
                  </span>
                </button>
              );
            })}
        </div>

         <div
            style={{
              padding: '16px 16px calc(16px + env(safe-area-inset-bottom))',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              gap: 10,
              position: 'relative',
              zIndex: 1001,
              background: '#fff',
            }}
          >
            <button
              onClick={onClearAll}
              className="btn btn-outline"
              style={{
                flex: 1,
                border: '1px solid var(--color-primary)',
                color: 'var(--color-primary)',
                background: '#fff',
              }}
            >
              Clear All
            </button>
            <button
              onClick={onClose}
              className="btn btn-primary"
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #1e0046 0%, #4d00ac 100%)',
                border: 'none',
                color: '#fff',
              }}
            >
              Done
            </button>
          </div>
      </div>
    </div>
  );
}

// --- Assignee row -----------------------------------------------------------

function AssigneeRow({ label, required, selected, onOpenModal }) {
  return (
    <div>
      <label className="field-label">
        {label}
        {required && <span style={{ color: '#EF4444' }}> *</span>}
      </label>
      <div className="assignee-photo-row">
        <div className="assignee-add-round" onClick={onOpenModal} style={{ cursor: 'pointer' }}>
          <Plus size={16} />
        </div>
        {selected.map((emp) => (
          <div className="assignee-photo-item" key={emp.Employee_Cd}>
            <AssigneeAvatar employee={emp} />
            <div className="assignee-photo-name">{getFirstName(emp.EmployeeName)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Default/blank form state
function blankState() {
  return {
    title: '',
    description: '',
    startDate: '',
    dueDate: '',
    hours: 0 ,
    days: 0,
    approvalRequired: false,
    proofRequired: true,
    proofType: 'images',
    showAdditional: false,
    taskMode: 'normal',
    recurringType: 'daily',
    dailyInterval: 1,
    weeklyInterval: 1,
    selectedDays: ['Mon'],
    monthlyInterval: 1,
    monthDay: 1,
    endType: 'count',
    runCount: 10,
    endDate: '',
    visibleToDepartment: false,
    dependencyRequired: false,
    referenceLinks: [],
  };
}

export default function CreateTask() {
  const location = useLocation();
  const navigate = useNavigate();
  const draft = location.state?.draft;
  const initial = blankState();


  const isSubtask = location.state?.isSubtask || false;
  const editMode = location.state?.editMode;
  const taskId = location.state?.taskId;
  const templateId = location.state?.templateId;
  const isTemplate = location.state?.isTemplate || false;
  
  const [parentTaskId, setParentTaskId] = useState(
    location.state?.parentTaskId || null
  );
  // Restore fields from location.state.draft if returning from Preview Task
  const [title, setTitle] = useState(draft?.title ?? initial.title);
  const [description, setDescription] = useState(draft?.description ?? initial.description);
  const [startDate, setStartDate] = useState(draft?.startDate ?? initial.startDate);
  const [dueDate, setDueDate] = useState(draft?.dueDate ?? initial.dueDate);
  const [hours, setHours] = useState(draft?.hours ?? initial.hours);
  const [days, setDays] = useState(draft?.days ?? initial.days);
  const [approvalRequired, setApprovalRequired] = useState(draft?.approvalRequired ?? initial.approvalRequired);
  const [proofRequired, setProofRequired] = useState(draft?.proofRequired ?? initial.proofRequired);
  const [proofType, setProofType] = useState(draft?.proofType ?? initial.proofType);
  const [showAdditional, setShowAdditional] = useState(draft?.showAdditional ?? initial.showAdditional);

  const [taskMode, setTaskMode] = useState(draft?.taskMode ?? initial.taskMode);

  const [recurringType, setRecurringType] = useState(draft?.recurringType ?? initial.recurringType);
  const [dailyInterval, setDailyInterval] = useState(draft?.dailyInterval ?? initial.dailyInterval);

  const [weeklyInterval, setWeeklyInterval] = useState(draft?.weeklyInterval ?? initial.weeklyInterval);
  const [selectedDays, setSelectedDays] = useState(draft?.selectedDays ?? initial.selectedDays);

  const [monthlyInterval, setMonthlyInterval] = useState(draft?.monthlyInterval ?? initial.monthlyInterval);
  const [monthDay, setMonthDay] = useState(draft?.monthDay ?? initial.monthDay);

  const [endType, setEndType] = useState(draft?.endType ?? initial.endType);
  const [runCount, setRunCount] = useState(draft?.runCount ?? initial.runCount);
  const [endDate, setEndDate] = useState(draft?.endDate ?? initial.endDate);

  // --- Dropdown option lists ---
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [clientOptions, setClientOptions] = useState(draft?.clientOptions ?? []);
  const [projectOptions, setProjectOptions] = useState(draft?.projectOptions ?? []);
  const [priorityOptions, setPriorityOptions] = useState([]);
  const [taskTypeOptions, setTaskTypeOptions] = useState([]);
  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [dependencyTaskOptions, setDependencyTaskOptions] = useState([]);

  // --- Selected values (restored from draft) ---
  const [selectedCategory, setSelectedCategory] = useState(draft?.selectedCategory ?? null);
  const [selectedClient, setSelectedClient] = useState(draft?.selectedClient ?? null);
  const [selectedProject, setSelectedProject] = useState(draft?.selectedProject ?? null);
  const [selectedPriority, setSelectedPriority] = useState(draft?.selectedPriority ?? null);
  const [selectedTaskType, setSelectedTaskType] = useState(draft?.selectedTaskType ?? null);
  const [selectedDepartment, setSelectedDepartment] = useState(draft?.selectedDepartment ?? null);
  const [selfAssign, setSelfAssign] = useState(draft?.selfAssign ?? false);

  // --- Visible to Department ---
  const [visibleToDepartment, setVisibleToDepartment] = useState(draft?.visibleToDepartment ?? initial.visibleToDepartment);
  const [selectedVisibilityDepartment, setSelectedVisibilityDepartment] = useState(draft?.selectedVisibilityDepartment ?? null);

  // --- Dependency Required ---
  const [dependencyRequired, setDependencyRequired] = useState(draft?.dependencyRequired ?? initial.dependencyRequired);
  const [selectedDependencyTask, setSelectedDependencyTask] = useState(draft?.selectedDependencyTask ?? null);
  const [loadingDependencyTasks, setLoadingDependencyTasks] = useState(false);

  const [saveAsTemplate, setSaveAsTemplate] = useState(
  draft?.saveAsTemplate ?? false
);

  // --- Loading flags ---
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingPriorities, setLoadingPriorities] = useState(false);
  const [loadingTaskTypes, setLoadingTaskTypes] = useState(false);
  const [loadingDepartments, setLoadingDepartments] = useState(false);

  // --- Employees / assignees ---
  const [allExecutives, setAllExecutives] = useState([]);
  const [executives, setExecutives] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(false);

  const [primaryAssignees, setPrimaryAssignees] = useState(draft?.primaryAssignees ?? []);
  const [reviewers, setReviewers] = useState(draft?.reviewers ?? []);

  // active picker modal: 'primary' | 'reviewer' | null
  const [activeModal, setActiveModal] = useState(null);

  // --- File upload ---
  const [attachments, setAttachments] = useState(draft?.attachments ?? []);

  // --- Reference links (multiple) ---
  const [referenceLinks, setReferenceLinks] = useState(draft?.referenceLinks ?? initial.referenceLinks);
  const [linkInput, setLinkInput] = useState('');

  // --- Image preview lightbox ---
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewKind, setPreviewKind] = useState('image');
  const [previewName, setPreviewName] = useState('');



useEffect(() => {
  if (!isTemplate || !templateId) return;

  async function loadTemplate() {
    try {
      const task = await fetchTaskDetails(templateId);

      setTitle(task.task_title || "");
      setDescription(task.task_description || "");

      setSelectedCategory(
        task.client_category
          ? { value: task.client_category, label: task.client_category }
          : null
      );

      setSelectedClient(
        task.client_id
          ? { value: task.client_id, label: task.client_name }
          : null
      );

      setSelectedProject(
        task.project_id
          ? { value: task.project_id, label: task.project_name }
          : null
      );

      setSelectedPriority(
        task.priority
          ? { value: task.priority, label: task.priority_name }
          : null
      );

      setSelectedTaskType(
        task.task_type
          ? { value: task.task_type, label: task.task_type_name }
          : null
      );

      setSelectedDepartment(
        task.role_dep_cd
          ? { value: task.role_dep_cd, label: task.role_dep_name }
          : null
      );

      // Everything else — startDate/dueDate, hours/days, primaryAssignees,
      // reviewers, attachments, referenceLinks, approvalRequired,
      // proofRequired, dependencyRequired, visibleToDepartment, selfAssign —
      // is intentionally left at blankState() defaults.
    } catch (err) {
      toast.error("Unable to load template");
    }
  }

  loadTemplate();
}, [isTemplate, templateId]);

  // Load Client Category, Priority, Task Type, Department, Employees on mount
  useEffect(() => {
    let cancelled = false;

    setLoadingCategories(true);
    fetchClientCatDropdown({ operation: 'ClientCategory' })
      .then((data) => {
        if (!cancelled) {
          setCategoryOptions(
            data.map((c) => ({ value: c.ClientCategory, label: c.ClientCategory }))
          );
        }
      })
      .catch((err) => console.error('Failed to load client categories', err))
      .finally(() => !cancelled && setLoadingCategories(false));

    setLoadingPriorities(true);
    fetchTicketDropdown({ appName: 'WorkFlow', type: 'Priority' })
      .then((data) => {
        if (!cancelled) {
          setPriorityOptions(data.map((p) => ({ value: p.DID, label: p.Dvalue })));
        }
      })
      .catch((err) => console.error('Failed to load priorities', err))
      .finally(() => !cancelled && setLoadingPriorities(false));

    setLoadingTaskTypes(true);
    fetchTicketDropdown({ appName: 'WorkFlow', type: 'Task' })
      .then((data) => {
        if (!cancelled) {
          setTaskTypeOptions(
            data.map((t) => ({ value: t.OfficeTask_Cd, label: t.Task_Name }))
          );
        }
      })
      .catch((err) => console.error('Failed to load task types', err))
      .finally(() => !cancelled && setLoadingTaskTypes(false));

    setLoadingDepartments(true);
    fetchDepartmentDropdown()
      .then((data) => {
        if (!cancelled) {
          setDepartmentOptions(
            data.map((dep) => ({ value: dep.ORT_Cat_Cd, label: dep.ORT_CategoryName }))
          );
        }
      })
      .catch((err) => console.error('Failed to load departments', err))
      .finally(() => !cancelled && setLoadingDepartments(false));

   setLoadingEmployees(true);
    fetchDropdownBundle()
      .then((data) => {
        if (!cancelled) {
          setAllExecutives(data.executive ?? []);
          setExecutives(data.executive ?? []);
        }
      })
      .catch((err) => console.error("Failed to load executives", err))
      .finally(() => !cancelled && setLoadingEmployees(false));

    return () => {
      cancelled = true;
    };
  }, []);

  // Re-fetch employees scoped to department when Visible-to-Department is toggled on + department chosen
useEffect(() => {
  if (visibleToDepartment && selectedVisibilityDepartment) {
    let cancelled = false;
    setLoadingEmployees(true);

    // NOTE: assumed payload shape — adjust `department_cd` key to match your backend
    api.post('get-dropdown-data', { department_cd: selectedVisibilityDepartment.value })
      .then(({ data: body }) => {
        if (!cancelled && body?.status) {
          setExecutives(body.data?.executive ?? []);
        }
      })
      .catch((err) => console.error('Failed to load department employees', err))
      .finally(() => !cancelled && setLoadingEmployees(false));

    return () => { cancelled = true; };
  }

  // toggle off or no department selected yet -> show everyone again
  setExecutives(allExecutives);
}, [visibleToDepartment, selectedVisibilityDepartment, allExecutives]);



useEffect(() => {
  if (!visibleToDepartment || !selectedVisibilityDepartment) return;
  if (loadingEmployees) return;          // wait until the fetch finishes
  if (executives.length === 0) return;   // don't wipe against an empty/not-yet-loaded list

  const validIds = new Set(executives.map((e) => e.Employee_Cd));
  setPrimaryAssignees((prev) => prev.filter((e) => validIds.has(e.Employee_Cd)));
  // reviewers intentionally NOT filtered — reviewer list is always full org
}, [executives, loadingEmployees]);



  // Load Dependency Task list only when the toggle is switched on (lazy-load)
  useEffect(() => {
    if (!dependencyRequired) return;
    if (dependencyTaskOptions.length > 0) return;

    let cancelled = false;
    setLoadingDependencyTasks(true);

    fetchDependencyTaskDropdown({ operation: 'Task' })
      .then((data) => {
        if (!cancelled) {
          setDependencyTaskOptions(
            data.map((t) => ({ value: t.task_id ?? t.Task_Cd, label: t.task_title ?? t.Task_Name }))
          );
        }
      })
      .catch((err) => console.error('Failed to load dependency tasks', err))
      .finally(() => !cancelled && setLoadingDependencyTasks(false));

    return () => {
      cancelled = true;
    };
  }, [dependencyRequired]);


  async function fetchTaskDetails(taskId) {
    const { data } = await api.post("task-details", {
      operation: "fetch",
      task_id: taskId,
    });

    if (data.error) {
      throw new Error(data.message);
    }

    return data.data;
  }

  const prevCategoryRef = useRef(selectedCategory?.value);

  // Load Client + Project whenever the selected Client Category changes
  useEffect(() => {
    if (!selectedCategory) {
      setClientOptions([]);
      setProjectOptions([]);
      setSelectedClient(null);
      setSelectedProject(null);
      prevCategoryRef.current = null;
      return;
    }

    // Only clear selected client & project if user picked a DIFFERENT category
    if (prevCategoryRef.current && prevCategoryRef.current !== selectedCategory.value) {
      setSelectedClient(null);
      setSelectedProject(null);
    }
    prevCategoryRef.current = selectedCategory.value;

    let cancelled = false;
    setLoadingClients(true);
    setLoadingProjects(true);

    fetchClientCatDropdown({ operation: 'Client', ClientCat: selectedCategory.value })
      .then((data) => {
        if (!cancelled) {
          setClientOptions(data.map((c) => ({ value: c.Client_Cd, label: c.ClientName })));
        }
      })
      .catch((err) => console.error('Failed to load clients', err))
      .finally(() => !cancelled && setLoadingClients(false));

    fetchClientCatDropdown({ operation: 'Project', ClientCat: selectedCategory.value })
      .then((data) => {
        if (!cancelled) {
          setProjectOptions(data.map((p) => ({ value: p.Project_Cd, label: p.ProjectName })));
        }
      })
      .catch((err) => console.error('Failed to load projects', err))
      .finally(() => !cancelled && setLoadingProjects(false));

    return () => {
      cancelled = true;
    };
  }, [selectedCategory]);


  useEffect(() => {
  if (startDate && dueDate) {
    const maxDays = calcRequiredDays(startDate, dueDate);
    const maxHours = maxDays * 24;
    setDays((d) => Math.min(d, maxDays));
    setHours((h) => Math.min(h, maxHours));
  }
}, [startDate, dueDate]);

  function toggleAssignee(role, emp) {
    const setter = role === 'primary' ? setPrimaryAssignees : setReviewers;
    setter((prev) => {
      const exists = prev.some((e) => e.Employee_Cd === emp.Employee_Cd);
      return exists ? prev.filter((e) => e.Employee_Cd !== emp.Employee_Cd) : [...prev, emp];
    });
  }

  function handleFileChange(e) {
    const files = Array.from(e.target.files || []);
    setAttachments((prev) => [...prev, ...files]);
    e.target.value = '';
  }

  // function removeAttachment(index, e) {
  //   e.stopPropagation();
  //   setAttachments((prev) => prev.filter((_, i) => i !== index));
  // }

 function removeAttachment(index, e) {
    e?.stopPropagation();
    setAttachments((prev) => prev.filter((_, i) => i !== index));

    // If needed later, you can also collect attachment_id here
    // for delete API.
  }

  // --- Reference link handlers -------------------------------------------
  function addReferenceLink() {
    const value = linkInput.trim();
    if (!value) return;

    if (!isLikelyUrl(value)) {
      toast.error('Please enter a valid link (starting with http:// or https://)');
      return;
    }

    if (referenceLinks.includes(value)) {
      toast.error('This link has already been added');
      return;
    }

    setReferenceLinks((prev) => [...prev, value]);
    setLinkInput('');
  }

  function removeReferenceLink(index) {
    setReferenceLinks((prev) => prev.filter((_, i) => i !== index));
  }

  function openImagePreview(file, e) {
    e.stopPropagation();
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
    setPreviewName('');
  }

  // --- Sequential One-by-One Toast Validation ---
  function handleProceed() {
    if (!title.trim()) {
      toast.error('Please enter task title');
      return;
    }
    if (!description.trim()) {
      toast.error('Please enter task description');
      return;
    }
    if (!selectedPriority) {
      toast.error('Please select priority');
      return;
    }
    if (!selectedDepartment) {
      toast.error('Please select Role');
      return;
    }
    if (!selectedCategory) {
      toast.error('Please select category');
      return;
    }
    if (!selectedClient) {
      toast.error('Please select client');
      return;
    }
    if (!selectedProject) {
      toast.error('Please select project');
      return;
    }
    if (!selectedTaskType) {
      toast.error('Please select task type');
      return;
    }

     if (visibleToDepartment && !selectedVisibilityDepartment) {
        toast.error("Department is required when Visible to Department is enabled.");
        return;
      }
    if (!startDate) {
      toast.error('Please select start date');
      return;
    }
   

    if (taskMode === 'normal') {
      if (!dueDate) {
        toast.error('Please select due date');
        return;
      }
    }

    if (dependencyRequired && !selectedDependencyTask) {
      toast.error('Please select a dependency task');
      return;
    }

    if (taskMode === 'recurring' && endType === 'date') {
      if (!endDate) {
        toast.error('Please select end date');
        return;
      }
      if (new Date(endDate) < new Date(startDate)) {
        toast.error('End date must be on or after start date');
        return;
      }
    }

      let finalReferenceLinks = [...referenceLinks];
        if (linkInput.trim()) {
          const val = linkInput.trim();
          if (isLikelyUrl(val) && !finalReferenceLinks.includes(val)) {
            finalReferenceLinks.push(val);
            setReferenceLinks(finalReferenceLinks);
            setLinkInput('');
          }
        }

    const draft = {
      title,
      description,
      editMode,
      taskId,
      parentTaskId,
      isSubtask,
      priority: selectedPriority?.label || "",
      DID: selectedPriority?.value || "",
      selectedPriority,
      department: selectedDepartment?.label || "",
      departmentCd: selectedDepartment?.value || "",
      selectedDepartment,
      visibleToDepartment,
      visibilityDepartment: selectedVisibilityDepartment?.label || "",
      visibilityDepartmentCd: selectedVisibilityDepartment?.value || "",
      selectedVisibilityDepartment,
      clientCategory: selectedCategory?.value || "",
      clientCategoryName: selectedCategory?.label || "",
      selectedCategory,
      client: selectedClient?.value || "",
      clientName: selectedClient?.label || "",
      selectedClient,
      project: selectedProject?.value || "",
      projectName: selectedProject?.label || "",
      selectedProject,
      clientOptions,
      projectOptions,
      taskType: selectedTaskType?.label || "",
      taskTypeCd: selectedTaskType?.value || "",
      selectedTaskType,
      primaryAssignees,
      reviewers,
      startDate,
      dueDate,
      hours,
      days,
      requiredDays: calcRequiredDays(startDate, dueDate),
      approvalRequired,
      selfAssign,
      saveAsTemplate,
      proofRequired,
      proofType,
      dependencyRequired,
      dependencyTask: selectedDependencyTask?.label || "",
      dependencyTaskId: selectedDependencyTask?.value || "",
      selectedDependencyTask,
      attachments,
      // referenceLinks,
      referenceLinks: finalReferenceLinks,
      taskMode,
      recurringType,
      dailyInterval,
      weeklyInterval,
      selectedDays,
      monthlyInterval,
      monthDay,
      endType,
      runCount,
      endDate,
      showAdditional,
    };

    navigate("/create-task", { state: { draft }, replace: true });
    navigate("/preview-task", {
      state: {
        draft,
        editMode,
        taskId,
      },
    });
  }

  function handleCancel() {
    const blank = blankState();
    setTitle(blank.title);
    setDescription(blank.description);
    setStartDate(blank.startDate);
    setDueDate(blank.dueDate);
    setHours(blank.hours);
    setDays(blank.days);
    setApprovalRequired(blank.approvalRequired);
    setProofRequired(blank.proofRequired);
    setProofType(blank.proofType);
    setShowAdditional(blank.showAdditional);
    setTaskMode(blank.taskMode);
    setRecurringType(blank.recurringType);
    setDailyInterval(blank.dailyInterval);
    setWeeklyInterval(blank.weeklyInterval);
    setSelectedDays(blank.selectedDays);
    setMonthlyInterval(blank.monthlyInterval);
    setMonthDay(blank.monthDay);
    setEndType(blank.endType);
    setRunCount(blank.runCount);
    setEndDate(blank.endDate);

    setSelectedCategory(null);
    setSelectedClient(null);
    setSelectedProject(null);
    setSelectedPriority(null);
    setSelectedTaskType(null);
    setSelectedDepartment(null);

    setVisibleToDepartment(blank.visibleToDepartment);
    setSelectedVisibilityDepartment(null);

    setDependencyRequired(blank.dependencyRequired);
    setSelectedDependencyTask(null);

    setPrimaryAssignees([]);
    setReviewers([]);
    setAttachments([]);
    setReferenceLinks(blank.referenceLinks);
    setLinkInput('');

    navigate("/create-task", { replace: true, state: {} });
  }

  const currentModalRole = activeModal;
  const currentModalSelected = currentModalRole === 'primary' ? primaryAssignees : reviewers;

  // ---------------------------------------------------------------------
  // EDIT MODE: fetch existing task and hydrate the form.
  // Field names below match the actual /task-details response:
  //   start_date, target_date, client_id, client_name, project_id,
  //   project_name, priority, priority_name, task_type, task_type_name,
  //   department_cd, department_name, primary_assignees[], reviewers[]
  //   (each with executive_id / executive_name)
  // ---------------------------------------------------------------------
  useEffect(() => {
    if (!editMode || !taskId) return;

    async function loadTask() {
      try {
        const task = await fetchTaskDetails(taskId);
        setParentTaskId(task.parent_task_id || null);

        setTitle(task.task_title || "");
        setDescription(task.task_description || "");

        // Dates — API returns start_date / target_date, not exp_start_date / exp_due_date
        setStartDate(task.start_date || "");
        setDueDate(task.target_date || "");

        setHours(Number(task.estimate_hrs || 0));
        setDays(Number(task.required_days || 1));

        setApprovalRequired(task.is_approval_required == 1);
        setProofRequired(task.proof_required == 1);
        setDependencyRequired(task.dependency_required == 1);

        setSelfAssign(
          (task.primary_assignees?.length ?? 0) === 0 &&
          (task.assignees?.length ?? 0) === 0
        );

        setVisibleToDepartment(
          task.task_visibility ? task.task_visibility === "Department" : false
        );

        // Category
        setSelectedCategory(
          task.client_category
            ? { value: task.client_category, label: task.client_category }
            : null
        );

        // Client — API key is client_id, not client_cd
        setSelectedClient(
          task.client_id
            ? { value: task.client_id, label: task.client_name }
            : null
        );

        // Project — API key is project_id, not project_cd
        setSelectedProject(
          task.project_id
            ? { value: task.project_id, label: task.project_name }
            : null
        );

        // Priority
        setSelectedPriority(
          task.priority
            ? { value: task.priority, label: task.priority_name }
            : null
        );

        // Task Type
        setSelectedTaskType(
          task.task_type
            ? { value: task.task_type, label: task.task_type_name }
            : null
        );

        // Department (Role)
        setSelectedDepartment(
          task.role_dep_cd
            ? { value: task.role_dep_cd, label: task.role_dep_name }
            : null
        );

        // Visible-to Department
        if (task.department_cd) {
          setSelectedVisibilityDepartment({
            value: task.department_cd,
            label: task.department_name,
          });
        } else {
          setSelectedVisibilityDepartment(null);
        }

        // Dependency task
        if (task.dependency_task_id) {
          setSelectedDependencyTask({
            value: task.dependency_task_id,
            label: task.dependency_task_title,
          });
        } else {
          setSelectedDependencyTask(null);
        }

        // Primary Assignees — read directly from task.primary_assignees[]
        setPrimaryAssignees(
          (task.primary_assignees || []).map((x) => ({
            Employee_Cd: x.executive_id,
            EmployeeName: x.executive_name,
          }))
        );

        // Reviewers — read directly from task.reviewers[]
        setReviewers(
          (task.reviewers || []).map((x) => ({
            Employee_Cd: x.executive_id,
            EmployeeName: x.executive_name,
          }))
        );

        // Attachments
       const rawAttachments = Array.isArray(task.attachments) ? task.attachments : [];
          const fileAttachments = rawAttachments.filter((a) => a.file_url);
          const linkEntries = rawAttachments.filter((a) => a.external_link);

          let extractedLinks = [];
          linkEntries.forEach((a) => {
            try {
              const parsed = JSON.parse(a.external_link);
              extractedLinks = extractedLinks.concat(Array.isArray(parsed) ? parsed : [parsed]);
            } catch (e) {
              if (typeof a.external_link === 'string') extractedLinks.push(a.external_link);
            }
          });

          setAttachments(fileAttachments);
          setReferenceLinks(extractedLinks);

      } catch (err) {
        toast.error("Unable to load task");
      }
    }

    loadTask();
  }, [editMode, taskId]);

  return (
    <div className="scroll-area">
      <style>{`

      /* Start Date / Due Date only */
      .date-two-col {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 10px;
        width: 100%;
        box-sizing: border-box;
      }

      .date-field {
        min-width: 0;
        width: 100%;
        box-sizing: border-box;
      }

      .date-input {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
        display: block;
      }

      .date-input[type="date"] {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
      }

      @media (max-width: 480px) {
      .date-two-col {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 8px;
      }

      .date-field {
        min-width: 0;
      }

      .date-input {
        width: 100%;
        min-width: 0;
        font-size: 14px;
        padding-left: 10px;
        padding-right: 8px;
      }
    }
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
          title="Create Task"
          onBack={() => navigate("/")}
          rightContent={
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 700,
                cursor: editMode ? "not-allowed" : "pointer",
                whiteSpace: "nowrap",
                color: editMode ? "#999" : "blue",
                opacity: editMode ? 0.6 : 1,
              }}
            >
              <input
                type="checkbox"
                checked={saveAsTemplate}
                disabled={editMode}
                onChange={(e) => setSaveAsTemplate(e.target.checked)}
              />
              Save as Template
            </label>
          }
       />

      <div className="section-card">
        <div>
          <label className="field-label">Task Title <span style={{ color: '#EF4444' }}>*</span></label>
          <input
            className="field-input"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="field-label">Description <span style={{ color: '#EF4444' }}>*</span></label>
          <textarea
            className="field-textarea"
            placeholder="Description"
            maxLength={200}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="char-count">{description.length}/200</div>
        </div>
      </div>

      <div className="section-card">
        <div>
          <label className="field-label">Priority <span style={{ color: '#EF4444' }}>*</span></label>
          <div className="priority-row">
            {loadingPriorities && <span className="field-label">Loading...</span>}
            {priorityOptions.map((p) => (
              <button
                key={p.value}
                type="button"
                className={`priority-pill pr-${p.label.toLowerCase()}${
                  selectedPriority?.value === p.value ? ' active' : ''
                }`}
                onClick={() => setSelectedPriority(p)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="field-label">Role <span style={{ color: '#EF4444' }}>*</span></label>
          <Select
            styles={selectStyles}
            options={departmentOptions}
            value={selectedDepartment}
            onChange={setSelectedDepartment}
            isLoading={loadingDepartments}
            isClearable
            placeholder="Select Role"
          />
        </div>

        <div>
          <label className="field-label">Category <span style={{ color: '#EF4444' }}>*</span></label>
          <Select
            styles={selectStyles}
            options={categoryOptions}
            value={selectedCategory}
            onChange={setSelectedCategory}
            isLoading={loadingCategories}
            isClearable
            placeholder="Select Category"
          />
        </div>

        <div>
          <label className="field-label">Client <span style={{ color: '#EF4444' }}>*</span></label>
          <Select
            styles={selectStyles}
            options={clientOptions}
            value={selectedClient}
            onChange={setSelectedClient}
            isLoading={loadingClients}
            isDisabled={!selectedCategory}
            isClearable
            placeholder={selectedCategory ? 'Select Client' : 'Select Category First'}
          />
        </div>

        <div>
          <label className="field-label">Project <span style={{ color: '#EF4444' }}>*</span></label>
          <Select
            styles={selectStyles}
            options={projectOptions}
            value={selectedProject}
            onChange={setSelectedProject}
            isLoading={loadingProjects}
            isDisabled={!selectedCategory}
            isClearable
            placeholder={selectedCategory ? 'Select Project' : 'Select Category First'}
          />
        </div>

        <div>
          <label className="field-label">Task Type <span style={{ color: '#EF4444' }}>*</span></label>
          <Select
            styles={selectStyles}
            options={taskTypeOptions}
            value={selectedTaskType}
            onChange={setSelectedTaskType}
            isLoading={loadingTaskTypes}
            isClearable
            placeholder="Select Type"
          />
        </div>
      </div>

      <div className="section-card" style={{ gap: '10px' }}>
        <div className="toggle-row">
            <label className="field-label">Assign Self</label>
            <button
              className={`toggle${selfAssign ? " on" : ""}`}
              onClick={() => {
                setSelfAssign((v) => !v);
                if (!selfAssign) {
                  setPrimaryAssignees([]); // Clear assignees when enabled
                }
              }}
              aria-pressed={selfAssign}
            >
              <span className="toggle-knob" />
            </button>
          </div>

        <div className="toggle-row">
            <label className="field-label">Visible to Department</label>
            <button
              className={`toggle${visibleToDepartment ? " on" : ""}`}
              onClick={() => {
                setVisibleToDepartment((v) => !v);
                if (visibleToDepartment) {
                  setSelectedVisibilityDepartment(null); // Clear when turning off
                }
              }}
              aria-pressed={visibleToDepartment}
            >
              <span className="toggle-knob" />
            </button>
          </div>

          {visibleToDepartment && (
            <div>
              <label className="field-label">Department <span style={{ color: '#EF4444' }}>*</span></label>
              <Select
                styles={selectStyles}
                options={departmentOptions}
                value={selectedVisibilityDepartment}
                onChange={setSelectedVisibilityDepartment}
                isLoading={loadingDepartments}
                isClearable
                placeholder="Select Department"
              />
            </div>
          )}

        <AssigneeRow
          label="Primary Assignee"
          selected={primaryAssignees}
          onOpenModal={() => !selfAssign && setActiveModal("primary")}
        />

        <AssigneeRow
          label="Reviewer"
          // required
          selected={reviewers}
          onOpenModal={() => setActiveModal('reviewer')}
        />
      </div>

      <div className="section-card">
        {/* Task Mode */}
        <div className="segment-toggle">
          <button
            type="button"
            className={taskMode === 'normal' ? 'segment-btn active' : 'segment-btn'}
            onClick={() => setTaskMode('normal')}
          >
            Normal Task
          </button>

          {/* <button
            type="button"
            className={taskMode === 'recurring' ? 'segment-btn active' : 'segment-btn'}
            onClick={() => setTaskMode('recurring')}
          >
            Recurring Task
          </button> */}
        </div>

        {/* NORMAL TASK */}
        {taskMode === 'normal' && (
          <>
            <div className="date-two-col">
              <div className="date-field">
                <label className="field-label">
                  Start Date <span style={{ color: '#EF4444' }}>*</span>
                </label>

                <input
                  className="field-input date-input"
                  type="date"
                  min={getTodayStr()}
                  value={startDate}
                  onChange={(e) => {
                    const val = e.target.value;

                    setStartDate(val);

                    if (dueDate && val && dueDate < val) {
                      setDueDate('');
                    }
                  }}
                />
              </div>

              <div className="date-field">
                <label className="field-label">
                  Target Date / Due Date <span style={{ color: '#EF4444' }}>*</span>
                </label>

                <input
                  className="field-input date-input"
                  type="date"
                  min={startDate || getTodayStr()}
                  disabled={!startDate}
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
          </div>

            <div className="two-col">
              <div>
                <label className="field-label">Est. Hours <span style={{ color: '#EF4444' }}></span></label>

                <div className="stepper">
                  <button
                    className="stepper-btn"
                    onClick={() => setHours((h) => Math.max(0, +(h - 0.5).toFixed(1)))}
                  >
                    <Minus size={14} />
                  </button>

                  <span className="stepper-value">{hours} Hrs</span>

                  <button
                    className="stepper-btn"
                    disabled={
                      startDate && dueDate && hours >= calcRequiredDays(startDate, dueDate) * 24
                    }
                    onClick={() =>
                      setHours((h) => {
                        const max = startDate && dueDate ? calcRequiredDays(startDate, dueDate) * 24 : Infinity;
                        return Math.min(max, +(h + 0.5).toFixed(1));
                      })
                    }
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div>
                <label className="field-label">Est. Days <span style={{ color: '#EF4444' }}></span></label>

                  <div className="stepper">
                    <button className="stepper-btn" onClick={() => setDays((v) => Math.max(0, v - 1))}>
                      <Minus size={14} />
                    </button>
                    <span className="stepper-value">{days} Days</span>
                    <button
                      className="stepper-btn"
                      disabled={startDate && dueDate && days >= calcRequiredDays(startDate, dueDate)}
                      onClick={() =>
                        setDays((v) => {
                          const max = startDate && dueDate ? calcRequiredDays(startDate, dueDate) : Infinity;
                          return Math.min(max, v + 1);
                        })
                      }
                    >
                      <Plus size={14} />
                    </button>
                  </div>
              </div>
            </div>
          </>
        )}

        {/* RECURRING TASK */}
        {taskMode === 'recurring' && (
          <>
            <label className="field-label">Frequency</label>

            <div className="segment-toggle">
              <button
                className={recurringType === 'daily' ? 'segment-btn active' : 'segment-btn'}
                onClick={() => setRecurringType('daily')}
              >
                Daily
              </button>

              <button
                className={recurringType === 'weekly' ? 'segment-btn active' : 'segment-btn'}
                onClick={() => setRecurringType('weekly')}
              >
                Weekly
              </button>

              <button
                className={recurringType === 'monthly' ? 'segment-btn active' : 'segment-btn'}
                onClick={() => setRecurringType('monthly')}
              >
                Monthly
              </button>
            </div>

            {recurringType === 'daily' && (
              <div className="two-col">
                <div>
                  <label className="field-label">Repeat Every</label>

                  <div className="stepper">
                    <button
                      className="stepper-btn"
                      onClick={() => setDailyInterval((v) => Math.max(1, v - 1))}
                    >
                      <Minus size={14} />
                    </button>

                    <span className="stepper-value">{dailyInterval} Day</span>

                    <button className="stepper-btn" onClick={() => setDailyInterval((v) => v + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="field-label">Starts From <span style={{ color: '#EF4444' }}>*</span></label>

                  <input
                      className="field-input"
                      type="date"
                      min={getTodayStr()}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>
              </div>
            )}

            {recurringType === 'weekly' && (
              <>
                <label className="field-label">Select Days</label>

                <div className="day-chip-row">
                  {['M', 'T', 'W', 'Th', 'F', 'S', 'Su'].map((day) => (
                    <button
                      key={day}
                      type="button"
                      className={selectedDays.includes(day) ? 'day-chip active' : 'day-chip'}
                      onClick={() => {
                        if (selectedDays.includes(day)) {
                          setSelectedDays(selectedDays.filter((d) => d !== day));
                        } else {
                          setSelectedDays([...selectedDays, day]);
                        }
                      }}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                <label className="field-label">Repeat Every</label>

                <div className="stepper">
                  <button
                    className="stepper-btn"
                    onClick={() => setWeeklyInterval((v) => Math.max(1, v - 1))}
                  >
                    <Minus size={14} />
                  </button>

                  <span className="stepper-value">{weeklyInterval} Week</span>

                  <button className="stepper-btn" onClick={() => setWeeklyInterval((v) => v + 1)}>
                    <Plus size={14} />
                  </button>
                </div>
              </>
            )}

            {recurringType === 'monthly' && (
              <div className="two-col">
                <div>
                  <label className="field-label">Day of Month</label>

                  <select
                    className="field-input"
                    value={monthDay}
                    onChange={(e) => setMonthDay(Number(e.target.value))}
                  >
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="field-label">Repeat Every</label>

                  <div className="stepper">
                    <button
                      className="stepper-btn"
                      onClick={() => setMonthlyInterval((v) => Math.max(1, v - 1))}
                    >
                      <Minus size={14} />
                    </button>

                    <span className="stepper-value">{monthlyInterval} Month</span>

                    <button className="stepper-btn" onClick={() => setMonthlyInterval((v) => v + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            <label className="field-label">Ends</label>

            <div className="segment-toggle">
              <button
                className={endType === 'count' ? 'segment-btn active' : 'segment-btn'}
                onClick={() => setEndType('count')}
              >
                After Runs
              </button>

              <button
                className={endType === 'date' ? 'segment-btn active' : 'segment-btn'}
                onClick={() => setEndType('date')}
              >
                End Date
              </button>
            </div>

            {endType === 'count' ? (
              <div className="stepper">
                <button className="stepper-btn" onClick={() => setRunCount((v) => Math.max(1, v - 1))}>
                  <Minus size={14} />
                </button>

                <span className="stepper-value">{runCount} Times</span>

                <button className="stepper-btn" onClick={() => setRunCount((v) => v + 1)}>
                  <Plus size={14} />
                </button>
              </div>
            ) : (
              <div>
                <label className="field-label">End Date <span style={{ color: '#EF4444' }}>*</span></label>
                <input
                  className="field-input"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            )}
          </>
        )}
      </div>

      <div className="section-card">
        <div className="toggle-row">
          <label className="field-label">Proof Required</label>
          <button
            className={`toggle${proofRequired ? ' on' : ''}`}
            onClick={() => setProofRequired((v) => !v)}
            aria-pressed={proofRequired}
          >
            <span className="toggle-knob" />
          </button>
        </div>
        <div className="toggle-row">
          <label className="field-label">Approval Required</label>
          <button
            className={`toggle${approvalRequired ? " on" : ""}`}
              onClick={() => setApprovalRequired((v) => !v)}
              aria-pressed={approvalRequired}
            >
            <span className="toggle-knob" />
          </button>
        </div>
        <div className="toggle-row">
          <label className="field-label">Dependency Required</label>
          <button
            className={`toggle${dependencyRequired ? " on" : ""}`}
              onClick={() => {
                setDependencyRequired((v) => !v);
                if (dependencyRequired) {
                  setSelectedDependencyTask(null); // Clear when turning off
                }
              }}
              aria-pressed={dependencyRequired}
            >
            <span className="toggle-knob" />
          </button>
        </div>

        {dependencyRequired && (
          <div>
            <Select
              styles={selectStyles}
              options={dependencyTaskOptions}
              value={selectedDependencyTask}
              onChange={setSelectedDependencyTask}
              isLoading={loadingDependencyTasks}
              isClearable
              placeholder="Select Dependency Task"
            />
          </div>
        )}
      </div>

      <div className="section-card">
        <label className="field-label">Attachment</label>

        <div>
          <label className="field-label" style={{ fontWeight: 400 }}>Add Reference Link</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              className="field-input"
              placeholder="https://example.com/reference"
              value={linkInput}
              onChange={(e) => setLinkInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addReferenceLink();
                }
              }}
              style={{ flex: 1 }}
            />
            <button
              type="button"
              onClick={addReferenceLink}
              aria-label="Add reference link"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid var(--color-primary)',
                background: 'none',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Plus size={16} />
            </button>
          </div>

          {referenceLinks.length > 0 && (
            <div className="chip-row" style={{ marginTop: 10, flexWrap: 'wrap' }}>
              {referenceLinks.map((link, idx) => (
                <span className="doc-chip" key={`${link}-${idx}`}>
                  <LinkIcon size={13} />
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'inherit', textDecoration: 'none', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                  >
                    {link}
                  </a>
                  <button
                    type="button"
                    onClick={() => removeReferenceLink(idx)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      marginLeft: 6,
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                    aria-label={`Remove ${link}`}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <label className="upload-box" style={{ cursor: 'pointer', display: 'block' }}>
          Upload Attachment
          <input type="file" multiple onChange={handleFileChange} style={{ display: 'none' }} />
        </label>

        {attachments.length > 0 && (
          <div className="chip-row" style={{ marginTop: 10, flexWrap: 'wrap' }}>
            {attachments.map((file, idx) => {
              const clickable = getFileKind(file) !== 'other';
              return (
                <span
                  className="doc-chip"
                  key={`${file.name}-${idx}`}
                  onClick={(e) => openImagePreview(file, e)}
                  style={{ cursor: clickable ? 'pointer' : 'default' }}
                >
                  <FileText size={13} />
                  {file.name || (file.file_url ? file.file_url.split("/").pop() : 'Attachment')}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      removeAttachment(idx, e);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      marginLeft: 6,
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                    aria-label={`Remove ${file.name}`}
                  >
                    <X size={12} />
                  </button>
                </span>
              );
            })}
          </div>
        )}
      </div>

      <div className="form-footer">
        <button className="btn btn-outline" onClick={handleCancel}>
          Cancel
        </button>
        <button
          className="btn btn-primary"
          onClick={handleProceed}
          style={{
            background: 'linear-gradient(100.61deg, #130046 4.11%, #2F00AC 100.91%)',
            border: 'none',
            color: '#fff',
            boxShadow: '0 8px 20px rgba(47, 0, 172, 0.22)',
          }}
        >
          Proceed
        </button>
      </div>

      {activeModal && (
          <EmployeePickerModal
            title={activeModal === "primary" ? "Select Primary Assignee" : "Select Reviewer"}
            executives={activeModal === "primary" ? executives : allExecutives}
            loading={loadingEmployees}
            selectedIds={currentModalSelected.map((e) => e.Employee_Cd)}
            onToggle={(emp) => toggleAssignee(currentModalRole, emp)}
            onClearAll={() => (currentModalRole === 'primary' ? setPrimaryAssignees([]) : setReviewers([]))}
            onClose={() => setActiveModal(null)}
          />
        )}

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
