import { useState, useEffect } from 'react';
import { loadEmployeeDetails } from "../utils/auth";
import { useNavigate } from 'react-router-dom';
import {
  Search, Bell, Settings, ChevronDown, ChevronUp, TrendingUp,
  ClipboardList, Clock3, PlayCircle, UserPlus, CheckCircle2, BadgeCheck,
  FilePlus2, LayoutGrid, Repeat, Calendar, Users2, ShieldCheck,
} from 'lucide-react';
import api from '../data/api';

const iconMap = {
  plus: FilePlus2,
  layout: LayoutGrid,
  repeat: Repeat,
  calendar: Calendar,
  users: Users2,
  'shield-check': ShieldCheck,
};


export const stats = {
  totalTask: 23,
  pending: 8,
  ongoing: 8,
  assigned: 8,
  completed: 12,
  verified: 8,
};

export const quickActions = [
  {
    id: 'create',
    label: 'Create Task',
    icon: 'plus',
    color: '#7044CD',
    bg: 'linear-gradient(135deg, #FDF8FE 0%, #F5D5F7 100%)',
    border: '#E9D5E7',
  },
  {
    id: 'templates',
    label: 'Templates',
    icon: 'layout',
    color: '#00E1A5',
    bg: 'linear-gradient(135deg, #F8FEFA 0%, #D5F7E2 100%)',
    border: '#D5E9DE',
  },
  {
    id: 'recurring',
    label: 'Recurring Task',
    icon: 'repeat',
    color: '#006DE1',
    bg: 'linear-gradient(135deg, #F8FEFE 0%, #D5DFF7 100%)',
    border: '#D5DFE9',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    icon: 'calendar',
    color: '#3B867F',
    bg: 'linear-gradient(135deg, #F5FFFF 0%, #BFF5FE 100%)',
    border: '#D5E6E9',
  },
  {
    id: 'team',
    label: 'Team Task',
    icon: 'users',
    color: '#E1005E',
    bg: 'linear-gradient(135deg, #FEF8FB 0%, #F7D5DF 100%)',
    border: '#E9D5DD',
  },
  {
    id: 'verifications',
    label: 'Verifications',
    icon: 'shield-check',
    color: '#2D00A9',
    bg: 'linear-gradient(135deg, #F6F5FF 0%, #BFC4FE 100%)',
    border: '#D7D5E9',
  },
];

export const seedTasks = [
  {
    id: 't1',
    title: 'Create Web UI for Task Entry Screen',
    status: 'ongoing',
    date: '17 Jul 2026',
    assignees: ['SP', 'RK', 'JD'],
    priority: 'High',
    project: 'Q3 Warehouse Line Audit',
    department: 'Quality Assurance',
    category: 'Preventative',
    startDate: 'Oct 13, 2025',
    dueDate: 'Oct 24, 2025',
    duration: '40 Hours',
    description: 'Comprehensive review of safety protocols and maintenance efficiency on Line A.',
    leadAssignee: 'John Doe',
    createdBy: 'Shailesh Phadke',
    approvalRequired: true,
    proofRequired: true,
    attachments: ['Audit_Guidelines_v2.pdf', 'Checklist_Template.xlsx'],
    tags: ['Compliance', 'Safety'],
    activity: [
      { text: 'Jack started the task.', time: '6 hours ago' },
      { text: 'Task assigned to John Doe, by Admin.', time: '1 day ago' },
    ],
  },
];

const statMeta = [
  {
    key: 'totalTask',
    label: 'Total Task',
    icon: ClipboardList,
    bg: 'linear-gradient(135deg, #ECF1FF 0%, #D9EBFF 100%)',
    color: '#3D5CF2',
    iconBg: 'linear-gradient(180deg, #F8FEFE 0%, #CFDAF5 100%)',
    iconBorder: '#DBEAF9'
  },
  {
    key: 'pending',
    label: 'Pending',
    icon: Clock3,
    bg: 'linear-gradient(135deg, #FFFCF6 0%, #FFEFDA 100%)',
    color: '#E8752F',
    iconBg: 'linear-gradient(180deg, #FFF8F5 0%, #FEE2BF 100%)',
    iconBorder: '#F4F0DA'
  },
  {
    key: 'ongoing',
    label: 'On Going',
    icon: PlayCircle,
    bg: 'linear-gradient(135deg, #FAFFFF 0%, #C4F1FF 100%)',
    color: '#1B9AA6',
    iconBg: 'linear-gradient(180deg, #F5FFFF 0%, #BFFEF9 100%)',
    iconBorder: '#CDF2F1'
  },
  {
    key: 'assigned',
    label: 'Assigned',
    icon: UserPlus,
    bg: 'linear-gradient(135deg, #F8FEFF 0%, #DFF6FF 100%)',
    color: '#0891B2',
    iconBg: 'linear-gradient(180deg, #F5FDFF 0%, #DFF6FF 100%)',
    iconBorder: '#D3F3FF'
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    bg: 'linear-gradient(135deg, #FCFFFD 0%, #ECFFEA 100%)',
    color: '#1FAE6E',
    iconBg: 'linear-gradient(180deg, #F8FEF9 0%, #CFF5CF 100%)',
    iconBorder: '#DBEAF9'
  },
  {
    key: 'verified',
    label: 'Verified',
    icon: BadgeCheck,
    bg: 'linear-gradient(135deg, #FDFDFF 0%, #E7E0FF 100%)',
    color: '#5B3DE0',
    iconBg: 'linear-gradient(180deg, #F5F5FF 0%, #C4BFFE 100%)',
    iconBorder: '#D6CDF2'
  }
];

function getTodayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [todaysTasks, setTodaysTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);


  const [authorized, setAuthorized] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  const [currentUser, setCurrentUser] = useState({
    name: "",
    initials: "",
    role: "",
    image: "",
  });

  const visibleStats = expanded ? statMeta : statMeta.slice(0, 3);
  const completedPct = Math.round((5 / 10) * 100);

  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
  const executiveId = Number(userInfo.Employee_Cd);


// useEffect(() => {
//   let cancelled = false;

//   const initialize = async () => {
//     try {
//       setAuthLoading(true);
//       setAuthorized(false);

//       const params = new URLSearchParams(window.location.search);

//       // Supports:
//       // ?employee_cd=ENCRYPTED_VALUE
//       // and older:
//       // ?dkey=ENCRYPTED_VALUE
//       const encryptedCode =
//         params.get("employee_cd") || params.get("dkey");

//       console.log("Received encrypted employee code:", encryptedCode);

//       if (!encryptedCode) {
//         if (!cancelled) {
//           setAuthorized(false);
//           setAuthMessage(
//             "Employee verification key was not received."
//           );
//           setShowAuthModal(true);
//           setAuthLoading(false);
//         }
//         return;
//       }

//       // Send encrypted value AS-IS to backend.
//       const result = await loadEmployeeDetails(encryptedCode);

//       if (cancelled) return;

//       if (result?.success && result?.employee) {
//         const employee = result.employee;

//         const employeeName =
//           employee.employee_name ||
//           employee.EmployeeName ||
//           "";

//         const initials = employeeName
//           .trim()
//           .split(/\s+/)
//           .filter(Boolean)
//           .map((x) => x[0])
//           .join("")
//           .substring(0, 2)
//           .toUpperCase();

//         setCurrentUser({
//           name: employeeName.trim(),
//           role:
//             employee.designation ||
//             employee.DesignationName ||
//             "",
//           image:
//             employee.profile_photo ||
//             employee.Profile_Photo ||
//             "",
//           initials,
//         });

//         // ONLY successful verification unlocks dashboard
//         setAuthorized(true);
//         setShowAuthModal(false);
//       } else {
//         setAuthorized(false);

//         setAuthMessage(
//           result?.message ||
//             "Employee verification failed."
//         );

//         setShowAuthModal(true);
//       }
//     } catch (error) {
//       console.error(
//         "Employee verification failed:",
//         error
//       );

//       if (!cancelled) {
//         setAuthorized(false);

//         setAuthMessage(
//           "Unable to verify employee. Please try again."
//         );

//         setShowAuthModal(true);
//       }
//     } finally {
//       if (!cancelled) {
//         setAuthLoading(false);
//       }
//     }
//   };

//   initialize();

//   return () => {
//     cancelled = true;
//   };
// }, []);

  useEffect(() => {
  const initialize = async () => {
    try {
      // Later replace "2555" with the decoded employee code
      const employee = await loadEmployeeDetails("2555");

      if (employee) {
        const initials = employee.EmployeeName.split(" ")
          .map((x) => x[0])
          .join("")
          .substring(0, 2);

        setCurrentUser({
          name: employee.EmployeeName,
          role: employee.DesignationName || "",
          image: employee.Profile_Photo,
          initials,
        });
      }
    } catch (err) {
      console.error("Failed to load employee details:", err);
    }
  };

  initialize();
}, []);





function handleDeleteTask(reason) {
  const taskId = taskToDelete.task_id || taskToDelete.id;
  setDeleting(true);
  api.post('task-details', {
    operation: 'delete',
    task_id: taskId,
    executive_id: executiveId,
    deactive_reason: reason,
  })
    .then(({ data: body }) => {
      if (body?.error) throw new Error(body.message);
      setTodaysTasks((prev) => prev.filter((t) => (t.task_id || t.id) !== taskId));
      setTaskToDelete(null);
    })
    .catch((err) => console.error('Failed to delete task', err))
    .finally(() => setDeleting(false));
}




  // Fetch today's tasks on mount using API
  useEffect(() => {

     // Do not load dashboard data until employee is verified
      // if (!authorized) {
      //   return;
      // }
      
    let cancelled = false;
    setLoading(true);
    const today = getTodayString();

    api.post('task-details', {
      operation: 'list',
      exp_start_date_from: today,
      exp_start_date_to: today,
    })
      .then(({ data: body }) => {
          if (!cancelled && body?.data) {
            setTodaysTasks(body.data);

            const taskIds = body.data.map((t) => t.task_id).filter(Boolean);
            if (taskIds.length > 0) {
              api.post('task-watchers', {
                operation: 'watched',
                task_id: taskIds,
                executive_id: executiveId,
              }).catch((err) => console.error('Failed to mark tasks watched', err));
            }
          }
        })
      .catch((err) => {
        console.error('Failed to load today tasks', err);
        if (!cancelled) setTodaysTasks(seedTasks);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function handleViewTask(task) {
  const taskId = task.task_id || task.id;
  if (taskId) {
    api.post('task-watchers', {
      operation: 'opened',
      task_id: taskId,
      executive_id: executiveId,
    }).catch((err) => console.error('Failed to mark task opened', err));
  }
  navigate('/task-details', { state: { task } });
}

  // Direct onClick Navigation for Quick Actions
  function handleQuickAction(id) {
    switch (id) {
      case 'create':
        navigate('/create-task');
        break;
      case 'templates':
        navigate('/TemplateCard');
        break;
      case 'calendar':
        navigate('/CalendarView');
        break;
      case 'verifications':
        navigate('/verification');
        break;
      case 'recurring':
      case 'team':
        navigate('/tasks');
        break;
      default:
        navigate('/tasks');
        break;
    }
  }

  function handleSeeAll() {
    navigate('/tasks');
  }

  return (
    <>
    {/* <div
      style={{
        filter:
          authLoading || !authorized
            ? "blur(8px)"
            : "none",
        pointerEvents:
          authLoading || !authorized
            ? "none"
            : "auto",
        userSelect:
          authLoading || !authorized
            ? "none"
            : "auto",
        transition: "filter 0.25s ease",
        minHeight: "100vh",
      }}
    > */}
    <div className="scroll-area">
      <div className="hello-header">
        <div className="avatar">
          {currentUser.image ? (
            <img
              src={currentUser.image}
              alt={currentUser.name}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          ) : (
            currentUser.initials
          )}
        </div>
        <div>
          <div className="hello-name">{currentUser.name}</div>
          <div className="hello-role">{currentUser.role}</div>
        </div>
        <div className="header-icons">
          <button className="icon-btn" aria-label="Search"><Search size={16} /></button>
          <button className="icon-btn" aria-label="Notifications">
            <Bell size={16} />
            <span className="bell-dot" />
          </button>
          <button className="icon-btn" aria-label="Settings"><Settings size={16} /></button>
        </div>
      </div>

      <div className="stat-grid">
        {visibleStats.map((s) => (
          <div
            className="stat-pill"
            key={s.key}
            style={{ background: s.bg, cursor: 'pointer' }}
            onClick={() => {
              if (s.key === 'verified' || s.key === 'pending') {
                navigate('/verification');
              } else {
                navigate('/tasks');
              }
            }}
          >
            <div
              className="stat-pill-icon"
              style={{
                background: s.iconBg,
                border: `1px solid ${s.iconBorder}`,
                boxShadow: `0 4px 12px ${s.color}15`
              }}
            >
              <s.icon size={15} color={s.color} />
            </div>
            <div>
              <div className="stat-pill-label">{s.label}</div>
              <div className="stat-pill-value" style={{ color: s.color }}>
                {String(stats[s.key] ?? 0).padStart(2, '0')}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="show-more-row">
        <button className="show-more-btn" onClick={() => setExpanded((v) => !v)}>
          {expanded ? 'Show Less' : 'Show More'}
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      <div className="progress-mini">
        <div className="progress-mini-ring">
          <svg width="42" height="42" viewBox="0 0 42 42">
            <circle cx="21" cy="21" r="18" fill="none" stroke="var(--color-border)" strokeWidth="4" />
            <circle
              cx="21" cy="21" r="18" fill="none" stroke="var(--color-primary)" strokeWidth="4"
              strokeDasharray={2 * Math.PI * 18}
              strokeDashoffset={2 * Math.PI * 18 * (1 - completedPct / 100)}
              strokeLinecap="round"
              transform="rotate(-90 21 21)"
            />
          </svg>
          <span className="progress-mini-pct">{completedPct}%</span>
        </div>
        <div style={{ textAlign: 'left' }}>
          <div className="progress-mini-title">Today's Progress</div>
          <div className="progress-mini-sub">Completed 5 of 10 Tasks</div>
        </div>
        <div className="progress-mini-trend"><TrendingUp size={15} /></div>
      </div>

      <div className="section-head">
        <div className="section-title">Quick Actions</div>
      </div>
      <div className="quick-grid">
        {quickActions.map((qa) => {
          const Icon = iconMap[qa.icon];
          return (
            <button className="quick-item" key={qa.id} onClick={() => handleQuickAction(qa.id)}>
              <div className="quick-icon" style={{ background: qa.bg }}>
                <Icon size={18} color={qa.color} />
              </div>
              <div className="quick-text">
                <div className="quick-label">{qa.label}</div>
                <div className="quick-sub">Tap to Open</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="section-head">
        <div className="section-title">Today's Task</div>
        <button className="section-link" style={{ border: "none", background: "transparent" }} onClick={handleSeeAll}>
          View all
        </button>
      </div>

      <div className="task-list" style={{ paddingBottom: 24 }}>
        {loading && <div style={{ textAlign: 'center', padding: 20 }}>Loading today's tasks...</div>}
        {!loading && todaysTasks.length === 0 && (
          <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-ink-soft)' }}>
            No tasks due today.
          </div>
        )}
        {!loading && todaysTasks.map((t) => (
          <TaskCard key={t.task_id || t.id} task={t} onView={handleViewTask} onDelete={setTaskToDelete} />
        ))}
      </div>
      <DeleteTaskModal
        task={taskToDelete}
        deleting={deleting}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleDeleteTask}
      />
    </div>
    {/* </div> */}
  {showAuthModal && !authorized && (
      <EmployeeVerificationModal
        message={authMessage}
      />
    )}
  </>
 );
}

const statusLabel = {
  ongoing: 'ONGOING',
  pending: 'PENDING',
  completed: 'COMPLETED',
  overdue: 'OVERDUE',
  assigned: 'ASSIGNED',
  submitted: 'SUBMITTED FOR REVIEW',
  draft: 'DRAFT',
  inprogress: 'IN PROGRESS',
  onhold: 'ON HOLD',
  blocked: 'BLOCKED',
  underreview: 'UNDER REVIEW',
  rework: 'REWORK',
  approved: 'APPROVED',
  rejected: 'REJECTED',
  closed: 'CLOSED',
  cancelled: 'CANCELLED',
};



export function EmployeeVerificationModal({ message }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(15, 23, 42, 0.55)",
        padding: 20,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 430,
          background: "#fff",
          borderRadius: 20,
          padding: "30px 28px",
          boxShadow: "0 25px 70px rgba(0,0,0,0.30)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            margin: "0 auto 18px",
            borderRadius: "50%",
            background: "#FEF2F2",
            border: "1px solid #FECACA",
            color: "#DC2626",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          !
        </div>

        <h2
          style={{
            margin: "0 0 10px",
            color: "#111827",
            fontSize: 21,
            fontWeight: 800,
          }}
        >
          Employee Verification Failed
        </h2>

        <p
          style={{
            margin: "0 0 18px",
            color: "#6B7280",
            fontSize: 14,
            lineHeight: 1.6,
          }}
        >
          {message ||
            "You are not authorized to access this dashboard."}
        </p>

        <div
          style={{
            background: "#F9FAFB",
            border: "1px solid #E5E7EB",
            borderRadius: 10,
            padding: "11px 14px",
            color: "#374151",
            fontSize: 13,
            lineHeight: 1.5,
          }}
        >
          Please contact your administrator if you believe
          this is an error.
        </div>
      </div>
    </div>
  );
}




export function DeleteTaskModal({ task, deleting, onCancel, onConfirm }) {
  const [reason, setReason] = useState('');

  if (!task) return null;

  return (
    <>
      <div className="activity-overlay" onClick={() => !deleting && onCancel()} />
      <div className="activity-sheet">
        <div className="activity-sheet-handle" />
        <div className="activity-sheet-header">
          <div className="activity-title">
            <span style={{ color: '#DC2626' }}>Delete Task</span>
          </div>
          <button className="activity-close" disabled={deleting} onClick={() => !deleting && onCancel()}>✕</button>
        </div>
        <div className="activity-sheet-content">
          <div
            style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: 12,
              padding: '12px 14px',
              marginBottom: 18,
              fontSize: 13.5,
              lineHeight: 1.5,
              color: '#991B1B',
            }}
          >
            This will permanently delete <strong>"{task.task_title || task.title}"</strong>. This action cannot be undone.
          </div>

          <label style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, display: 'block', color: '#374151' }}>
            Reason <span style={{ color: '#EF4444' }}>*</span>
          </label>
          <textarea
            rows={3}
            placeholder="Enter reason for deleting this task..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            disabled={deleting}
            style={{
              width: '100%',
              resize: 'none',
              border: '1px solid #E5E7EB',
              borderRadius: 12,
              padding: '10px 12px',
              fontSize: 14,
              fontFamily: 'inherit',
              color: '#1F2937',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <button className="btn btn-outline" disabled={deleting} onClick={onCancel}>
              Cancel
            </button>
            <button
              className="btn btn-primary"
              disabled={deleting || !reason.trim()}
              onClick={() => onConfirm(reason.trim())}
              style={{
                background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)',
                border: 'none',
                opacity: deleting || !reason.trim() ? 0.6 : 1,
                cursor: deleting || !reason.trim() ? 'not-allowed' : 'pointer',
              }}
            >
              {deleting ? 'Deleting...' : 'Delete Task'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function TaskCard({ task, onView, onDelete }) {
  const title = task.task_title || task.title;
  const description = task.task_description || task.description;
  const dueDate = task.target_date || task.dueDate;
  const createdBy = task.assigned_by_name || task.createdBy || 'Admin';

  const statusKey = (task.status_name || task.status || 'pending').toString().toLowerCase();
  const displayBadge = task.status_name || statusLabel[statusKey] || statusKey.toUpperCase();

  const isPending = statusKey === 'pending';
  const isOngoing = statusKey === 'ongoing';
  const isCompleted = statusKey === 'completed';
  const isAssignedBadge = statusKey === 'assigned';
  const isSubmittedBadge = statusKey === 'submitted for review';
  const isDraftBadge = statusKey === 'draft';
  const isInProgressBadge = statusKey === 'in progress';
  const isOnHoldBadge = statusKey === 'on hold';
  const isBlockedBadge = statusKey === 'blocked';
  const isUnderReviewBadge = statusKey === 'under review';
  const isReworkBadge = statusKey === 'rework';
  const isApprovedBadge = statusKey === 'approved';
  const isRejectedBadge = statusKey === 'rejected';
  const isClosedBadge = statusKey === 'closed';
  const isCancelledBadge = statusKey === 'cancelled';

  // left border colors for different statuses
  return (
    <div
      className={`task-card task-${statusKey}`}
      style={
        isAssignedBadge
          ? { borderLeft: '4px solid #0891B2', boxShadow: '0 2px 10px rgba(8, 145, 178, 0.08)' }
          : isSubmittedBadge
            ? { borderLeft: '4px solid #4F46E5', boxShadow: '0 2px 10px rgba(79, 70, 229, 0.08)' }
            : isApprovedBadge
              ? { borderLeft: '4px solid #16A34A', boxShadow: '0 2px 10px rgba(22, 163, 74, 0.08)' }
              : isRejectedBadge
                ? { borderLeft: '4px solid #B91C1C', boxShadow: '0 2px 10px rgba(185, 28, 28, 0.08)' }
                : isDraftBadge
                  ? { borderLeft: '4px solid #64748B', boxShadow: '0 2px 10px rgba(100, 116, 139, 0.08)' }
                  : isInProgressBadge
                    ? { borderLeft: '4px solid #2563EB', boxShadow: '0 2px 10px rgba(37, 99, 235, 0.08)' }
                    : isOnHoldBadge
                      ? { borderLeft: '4px solid #C2410C', boxShadow: '0 2px 10px rgba(194, 65, 12, 0.08)' }
                      : isBlockedBadge
                        ? { borderLeft: '4px solid #B91C1C', boxShadow: '0 2px 10px rgba(185, 28, 28, 0.08)' }
                        : isUnderReviewBadge
                          ? { borderLeft: '4px solid #7C3AED', boxShadow: '0 2px 10px rgba(124, 58, 237, 0.08)' }
                          : isReworkBadge
                            ? { borderLeft: '4px solid #EA580C', boxShadow: '0 2px 10px rgba(234, 88, 12, 0.08)' }
                            : isClosedBadge
                              ? { borderLeft: '4px solid #475569', boxShadow: '0 2px 10px rgba(71, 85, 105, 0.08)' }
                              : isCancelledBadge
                                ? { borderLeft: '4px solid #92400E', boxShadow: '0 2px 10px rgba(146, 64, 14, 0.08)' }    
                                  : isPending
                                    ? { borderLeft: '4px solid #E8752F', boxShadow: '0 2px 10px rgba(232, 117, 47, 0.08)' }
                                    : isOngoing
                                      ? { borderLeft: '4px solid #2563EB', boxShadow: '0 2px 10px rgba(37, 99, 235, 0.08)' }
                                      : isCompleted
                                        ? { borderLeft: '4px solid #15803D', boxShadow: '0 2px 10px rgba(21, 128, 61, 0.08)' }
                                         : undefined
      }
    >
      <div className="task-card-top">
        <div>
          <div className="task-title" style={{ marginBottom: '5px' }}>{title}</div>
          <div className="task-assignedby" style={{ color: '#004AC6', fontWeight: '800' }}>
            Assigned By :- {createdBy}
          </div>
        </div>
        <span
          className={`badge badge-${statusKey}`}
          style={
              isAssignedBadge
              ? { background: '#DFF6FF', color: '#0891B2', border: '1px solid #DFF6FF' }
              : isSubmittedBadge
                ? { background: '#EDF1FF', color: '#4F46E5', border: '1px solid #EDF1FF' }
                : isDraftBadge
                  ? { background: '#ECECEC', color: '#64748B', border: '1px solid #ECECEC' }
                  : isInProgressBadge
                    ? { background: '#EDF5FF', color: '#2563EB', border: '1px solid #EDF5FF' }
                    : isOnHoldBadge
                      ? { background: '#FFF7ED', color: '#D97706', border: '1px solid #FFF7ED' }
                      : isBlockedBadge
                        ? { background: '#FFEDED', color: '#DC2626', border: '1px solid #FFEDED' }
                        : isUnderReviewBadge
                          ? { background: '#FBEDFF', color: '#7C3AED', border: '1px solid #FBEDFF' }
                          : isReworkBadge
                            ? { background: '#FFF5ED', color: '#EA580C', border: '1px solid #FFF5ED' }
                            : isApprovedBadge
                              ? { background: '#EDFFF1', color: '#16A34A', border: '1px solid #EDFFF1' }
                              : isRejectedBadge
                                ? { background: '#FFEDED', color: '#B91C1C', border: '1px solid #FFEDED' }
                                : isClosedBadge
                                  ? { background: '#E2E2E2', color: '#475569', border: '1px solid #E2E2E2' }
                                  : isCancelledBadge
                                    ? { background: '#FFEEE8', color: '#92400E', border: '1px solid #FFEEE8' }
                                    : isPending
                                      ? { background: '#FFF7ED', color: '#F8A100', border: '1px solid #FFF7ED' }
                                      : isOngoing
                                        ? { background: '#EDF5FF', color: '#1D4ED8', border: '1px solid #EDF5FF' }
                                        : isCompleted
                                          ? { background: '#EDFFF1', color: '#15803D', border: '1px solid #EDFFF1' } 
                                           : undefined
            }
        >
          {displayBadge}
        </span>
      </div>
      <div className="task-desc">Desc:- {description}</div>
      <div className="task-card-bottom">
        <div className="task-due">DUE : {dueDate}</div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {onDelete && (
            <button
              className="view-link"
              style={{ color: '#DC2626', borderColor: '#FCA5A5' }}
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task);
              }}
            >
              Delete
            </button>
          )}
          <button className="view-link" onClick={() => onView(task)}>View</button>
        </div>
      </div>
    </div>
  );
}
