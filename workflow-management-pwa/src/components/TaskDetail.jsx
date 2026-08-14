// import { useState, useEffect  } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import {
//   ChevronDown, Users, Calendar, FileBox, ListChecks, Settings, Paperclip,
//   History, Edit3, RefreshCcw, MessageSquarePlus, UploadCloud, CheckCircle2,
//   GitBranch, Layers, Plus, Eye, Link as LinkIcon,
// } from 'lucide-react';
// import TopBar from './TopBar';
// import api from '../data/api';
// import toast from 'react-hot-toast';
// import UploadProof from './task-actions/UploadProof';
// import UpdateTaskStatus, { getStatusIdFromTask } from './task-actions/UpdateTaskStatus';
// import CommentModal from './task-actions/CommentModal';
// // import { tasks as seedTasks } from '../data/mockData';

// const statusLabel = {
//   ongoing: 'ONGOING',
//   pending: 'PENDING',
//   completed: 'COMPLETED',
//   overdue: 'OVERDUE',
// };

// function Accordion({ id, title, icon: Icon, open, onToggle, children, badge }) {
//   const isOpen = open === id;
//   return (
//     <div className={`accordion${isOpen ? ' open' : ''}`}>
//       <button className="accordion-head" onClick={() => onToggle(isOpen ? null : id)}>
//         <Icon size={16} color="var(--color-primary)" />
//         <span style={{ flex: 1, textAlign: 'left' }}>{title}</span>
//         {badge}
//         <ChevronDown size={16} />
//       </button>
//       {isOpen && <div className="accordion-body">{children}</div>}
//     </div>
//   );
// }

// function getInitials(fullName = '') {
//   if (!fullName) return 'U';
//   const parts = fullName.trim().split(/\s+/);
//   return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase();
// }

// export default function TaskDetail() {
//   const { state } = useLocation();
//   const navigate = useNavigate();

//   const task = state?.task || seedTasks[0];

//   const [showTotalViews, setShowTotalViews] = useState(false);
//   const [openSection, setOpenSection] = useState('subtask');
//   const [showActivityModel, setShowActivityModel] = useState(false);
//   const [showActionModel, setShowActionModel] = useState(false);
//   const [showUploadProof, setShowUploadProof] = useState(false);
//   const [showUpdateStatus, setShowUpdateStatus] = useState(false);
//   const [showCommentModal, setShowCommentModal] = useState(false);
//   const [activityLogs, setActivityLogs] = useState([]);
//   const [loadingActivity, setLoadingActivity] = useState(false);

//   const [selectedStatus, setSelectedStatus] = useState(
//     (task.status_name || task.status || 'pending').toString().toLowerCase(),
//   );

//   // Normalized Fields for both API response & Mock data
//   const title = task.task_title || task.title || 'Untitled Task';
//   const description = task.task_description || task.description || 'No description provided.';
//   const statusKey = (task.status_name || task.status || 'pending').toString().toLowerCase();
//   const badgeText = task.status_name || statusLabel[statusKey] || statusKey.toUpperCase();

//   const startDate = task.start_date || '-';
//   const dueDate = task.target_date || '-';
//   const estimateHrs = task.estimate_hrs || task.start_time || '0';
//   const requiredDays = task.required_days || '0';

//   const projectName = task.ProjectName || task.project || '—';
//   const DepartmentName = task.DepartmentName || '—';
//   const clientCategory = task.client_category || '—';
//   const clientName = task.ClientName || '—';
//   const taskTypeName = task.task_type_name || task.Task_Name || task.category || '—';
//   const priority = task.priority || '—';


//   const [showAcceptModal, setShowAcceptModal] = useState(false);
//   const [acceptRemark, setAcceptRemark] = useState("");
//   const [accepting, setAccepting] = useState(false);
//   const currentStatus =
//     task.status_id ??
//     task.status ??
//     task.status_name;

//   const isAccepted =
//     Number(currentStatus) === 3 ||
//     String(currentStatus).toLowerCase() === "accepted";

//   const [taskAccepted, setTaskAccepted] = useState(isAccepted);


//   const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

//   // Assignment fields — pulled from correct API keys
//   const createdByName = task.added_by_name || '-';
//   const reviewers = Array.isArray(task.reviewers) ? task.reviewers : [];
//   const assignees = Array.isArray(task.primary_assignees)
//     ? task.primary_assignees
//     : Array.isArray(task.assignees)
//     ? task.assignees
//     : [];

//   // Subtasks / Dependant tasks
//   const watchers = Array.isArray(task.watchers) ? task.watchers : [];
//   const subtasks = Array.isArray(task.subtasks) ? task.subtasks : [];
//   const dependantTasks = Array.isArray(task.dependant_tasks) ? task.dependant_tasks : [];
//   const pendingSubtaskCount = subtasks.filter(
//     (s) => (s.status_name || s.status || '').toString().toLowerCase() === 'pending'
//   ).length;

// const handleAcceptTask = async () => {
//   // if (!acceptRemark.trim()) {
//   //   toast.error("Please enter a remark.");
//   //   return;
//   // }

//   try {
//     setAccepting(true);

//     const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

//     const payload = {
//       task_id: task.task_id,
//       status: 3,
//       executive_cd: userInfo.Employee_Cd,
//       remark: acceptRemark,
//     };

//     const { data } = await api.post("/update-task-status", payload);

//     if (data.error) {
//       throw new Error(data.message);
//     }

//     toast.success(data.message || "Task accepted successfully.");

//     setTaskAccepted(true);
//     setShowAcceptModal(false);
//     setAcceptRemark("");
//   } catch (err) {
//     toast.error(
//       err.response?.data?.message ||
//       err.message ||
//       "Failed to accept task."
//     );
//   } finally {
//     setAccepting(false);
//   }
// };


// useEffect(() => {
//   if (!showActivityModel) return;

//   let cancelled = false;
//   setLoadingActivity(true);

//   api.post('get-task-activities', { task_id: task.task_id })
//     .then(({ data: body }) => {
//       if (!cancelled && !body?.error) {
//         setActivityLogs(body.data || []);
//       }
//     })
//     .catch((err) => console.error('Failed to load task activity', err))
//     .finally(() => !cancelled && setLoadingActivity(false));

//   return () => { cancelled = true; };
// }, [showActivityModel, task.task_id]);
  

//   return (
//     <div className="scroll-area">
//       <TopBar title="Detail View" onBack={() => navigate(-1)} />

//       <div className="detail-body">
//         <div className={`task-card task-${statusKey}`}>
//           <div className="task-card-top">
//             <div className="task-title">{title}</div>
//             <span className={`badge badge-${statusKey}`}>{badgeText}</span>
//           </div>
//           <p className="detail-hero-desc">{description}</p>
//           <div style={{ margin: '10px 0', fontSize: 13 }}>
//             <span style={{ color: 'var(--color-ink-soft)', fontWeight: 600 }}>Priority</span>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
//               <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#DC2626', display: 'inline-block' }} />
//               <span style={{ fontWeight: 700 }}>{priority}</span>
//             </div>
//           </div>
//           <div
//             style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, cursor: 'pointer' }}
//             onClick={() => setShowTotalViews(true)}
//           >
//             <Eye size={14} color="var(--color-ink-soft)" />
//             <span style={{ fontSize: 12, color: 'var(--color-ink-soft)', fontWeight: 600 }}>
//               Total Views: {watchers.length}
//             </span>
//           </div>
//          <button
//               className="start-btn"
//               disabled={accepting || taskAccepted}
//               onClick={() => setShowAcceptModal(true)}
//             >
//               {taskAccepted ? "Task Accepted" : "Accept Task"}
//           </button>
//         </div>

//         {/* Subtask */}
//         <Accordion
//           id="subtask"
//           title={`Subtask (${subtasks.length})`}
//           icon={Layers}
//           open={openSection}
//           onToggle={setOpenSection}
//           badge={
//             pendingSubtaskCount > 0 && (
//               <span
//                 style={{
//                   fontSize: 11,
//                   fontWeight: 700,
//                   color: '#DC2626',
//                   background: '#FEE2E2',
//                   padding: '2px 8px',
//                   borderRadius: 12,
//                   marginRight: 8,
//                 }}
//               >
//                 {pendingSubtaskCount} PENDING
//               </span>
//             )
//           }
//         >
//           <button
//             className="btn btn-outline"
//             style={{
//               width: '100%',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               gap: 6,
//               border: '1px dashed var(--color-primary)',
//               color: 'var(--color-primary)',
//               fontWeight: 600,
//               marginBottom: 12,
//             }}
//             onClick={() => navigate('/create-task', { state: { parentTaskId: task.task_id, isSubtask: true } })}
//           >
//             <Plus size={16} />
//             Add Subtask
//           </button>

//           {subtasks.length === 0 ? (
//             <div style={{ textAlign: 'center', padding: 12, color: 'var(--color-ink-soft)', fontSize: 13 }}>
//               No subtasks added.
//             </div>
//           ) : (
//            subtasks.map((sub, index) => {
//             const subStatus = (sub.status_name || sub.status || 'pending').toString().toLowerCase();
//             return (
//               <div
//                 key={sub.task_id || index}
//                 className={`subtask-item subtask-${subStatus}`}
//                 style={{
//                   borderLeft: `3px solid ${
//                     subStatus === 'completed' ? '#16A34A' : subStatus === 'overdue' ? '#DC2626' : '#F59E0B'
//                   }`,
//                   background: '#FAFAFC',
//                   borderRadius: 8,
//                   padding: '10px 12px',
//                   marginBottom: 8,
//                   cursor: 'pointer',
//                 }}
//                 onClick={() => navigate('/task-detail', { state: { task: sub } })}
//               >
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                   <div style={{ fontWeight: 700, fontSize: 13, flex: 1, paddingRight: 8 }}>
//                     {sub.task_title || sub.title}
//                   </div>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
//                     {/* EDIT SUBTASK */}
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();           // don't open detail view
//                         navigate('/create-task', {
//                           state: {
//                             editMode: true,
//                             taskId: sub.task_id || sub.Task_Cd,
//                           },
//                         });
//                       }}
//                       style={{
//                         background: 'none',
//                         border: 'none',
//                         cursor: 'pointer',
//                         padding: 2,
//                         color: 'var(--color-primary)',
//                         display: 'flex',
//                         alignItems: 'center',
//                       }}
//                       title="Edit Subtask"
//                     >
//                       <Edit3 size={14} />
//                     </button>

//                     <span className={`badge badge-${subStatus}`} style={{ fontSize: 10 }}>
//                       {statusLabel[subStatus] || subStatus.toUpperCase()}
//                     </span>
//                   </div>
//                 </div>
//                 <div
//                   style={{
//                     fontSize: 12,
//                     color: 'var(--color-ink-soft)',
//                     marginTop: 4,
//                     overflow: 'hidden',
//                     textOverflow: 'ellipsis',
//                     whiteSpace: 'nowrap',
//                   }}
//                 >
//                   Desc: {sub.task_description || sub.description || '—'}
//                 </div>
//               </div>
//             );
//           })
//           )}
//         </Accordion>

//         {/* Dependant Task */}
//         {/* <Accordion
//           id="dependant"
//           title="Dependant Task"
//           icon={GitBranch}
//           open={openSection}
//           onToggle={setOpenSection}
//         >
//           {dependantTasks.length === 0 ? (
//             <div style={{ textAlign: 'center', padding: 12, color: 'var(--color-ink-soft)', fontSize: 13 }}>
//               No dependant tasks linked.
//             </div>
//           ) : (
//             dependantTasks.map((dep, index) => {
//               const depStatus = (dep.status_name || dep.status || 'pending').toString().toLowerCase();
//               return (
//                 <div
//                   key={dep.task_id || index}
//                   className="assign-block"
//                   style={{
//                     justifyContent: 'space-between',
//                     background: '#FAFAFC',
//                     borderRadius: 8,
//                     padding: '10px 12px',
//                     marginBottom: 8,
//                   }}
//                 >
//                   <span style={{ fontWeight: 600, fontSize: 13 }}>{dep.task_title || dep.title}</span>
//                   <span className={`badge badge-${depStatus}`} style={{ fontSize: 10 }}>
//                     {statusLabel[depStatus] || depStatus.toUpperCase()}
//                   </span>
//                 </div>
//               );
//             })
//           )}
//         </Accordion> */}

//         {/* Assignment */}
//         <Accordion id="assignment" title="Assignment" icon={Users} open={openSection} onToggle={setOpenSection}>
//           {/* Created By */}
//           <div style={{ marginBottom: 14 }}>
//             <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, marginBottom: 6 }}>
//               Created By
//             </div>
//             <div className="assign-block">
//               <div className="mini-avatar" style={{ width: 34, height: 34, margin: 0, fontSize: 12 }}>
//                 {getInitials(createdByName)}
//               </div>
//               <div className="assign-name">{createdByName}</div>
//             </div>
//           </div>

//           {/* Reviewer */}
//           {reviewers.length > 0 && (
//             <div style={{ marginBottom: 14 }}>
//               <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, marginBottom: 6 }}>
//                 Reviewer
//               </div>
//               {reviewers.map((reviewer, index) => (
//                 <div key={reviewer.assigned_id || index} className="assign-block" style={{ marginBottom: 8 }}>
//                   <div className="mini-avatar" style={{ width: 34, height: 34, margin: 0, fontSize: 12 }}>
//                     {getInitials(reviewer.executive_name)}
//                   </div>
//                   <div className="assign-name">{reviewer.executive_name}</div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Assign To */}
//           {assignees.length > 0 && (
//             <div>
//               <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, marginBottom: 6 }}>
//                 Assign To
//               </div>
//               <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
//                 {assignees.map((user, index) => (
//                   <div
//                     key={user.assigned_id || index}
//                     style={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       gap: 6,
//                       background: '#F8F8FC',
//                       padding: '4px 8px',
//                       borderRadius: 20,
//                     }}
//                   >
//                     <div className="mini-avatar" style={{ width: 30, height: 30, margin: 0, fontSize: 11 }}>
//                       {getInitials(user.executive_name)}
//                     </div>
//                     <span style={{ fontSize: 12, fontWeight: 600 }}>{user.executive_name}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </Accordion>

//         {/* Schedule */}
//         <Accordion id="schedule" title="Schedule" icon={Calendar} open={openSection} onToggle={setOpenSection}>
//           <div className="schedule-card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//             <div className="schedule-item">
//               <div className="schedule-label">Start Date</div>
//               <div className="schedule-date">{startDate}</div>
//             </div>
//             <div className="schedule-arrow">→</div>
//             <div className="schedule-item end">
//               <div className="schedule-label">Due Date</div>
//               <div className="schedule-date">{dueDate}</div>
//             </div>
//           </div>

//           <div className="duration-section d-flex">
//             <div className="duration-label">Estimated Duration</div>
//             <div className="duration-value">{estimateHrs} Hours</div>

//             <div className="duration-label">Estimated Days</div>
//             <div className="duration-value">{requiredDays} Days</div>
//           </div>
//         </Accordion>

//         {/* Project Details */}
//         <Accordion id="project" title="Project Details" icon={FileBox} open={openSection} onToggle={setOpenSection}>
//           <div className="detail-row"><span className="k">Client</span><span className="v">{clientName}</span></div>
//           <div className="detail-row"><span className="k">Project</span><span className="v">{projectName}</span></div>
//           <div className="detail-row"><span className="k">Department</span><span className="v">{DepartmentName}</span></div>
//           <div className="detail-row"><span className="k">Category</span><span className="v">{clientCategory}</span></div>
//           <div className="detail-row"><span className="k">Task Type</span><span className="v">{taskTypeName}</span></div>
//           <div className="detail-row"><span className="k">Priority</span><span className="v">{priority}</span></div>
//         </Accordion>

//         {/* Instructions */}
//         <Accordion id="instructions" title="Instructions" icon={ListChecks} open={openSection} onToggle={setOpenSection}>
//           {description}
//         </Accordion>

//         {/* Task Settings */}
//         <Accordion id="settings" title="Task Settings" icon={Settings} open={openSection} onToggle={setOpenSection}>
//           <div className="detail-row">
//             <span className="k">Proof Required</span>
//             <span className="v" style={{ color: task.proof_required == 1 ? '#16A34A' : '#DC2626', fontWeight: 700 }}>
//               {task.proof_required == 1 ? 'Yes' : 'No'}
//             </span>
//           </div>
//           <div className="detail-row">
//             <span className="k">Approval Required</span>
//             <span className="v" style={{ color: task.is_approval_required == 1 ? '#16A34A' : '#DC2626', fontWeight: 700 }}>
//               {task.is_approval_required == 1 ? 'Yes' : 'No'}
//             </span>
//           </div>
//         </Accordion>

//         {/* Attachments */}
//         <Accordion id="attachments" title="Attachments" icon={Paperclip} open={openSection} onToggle={setOpenSection}>
//           {(() => {
//             const attachments = Array.isArray(task.attachments) ? task.attachments : [];
//             const fileAttachments = attachments.filter((a) => a.file_url);
//             const linkEntries = attachments.filter((a) => a.external_link);

//             // external_link is a JSON-stringified array of URLs — parse and flatten
//             const externalLinks = linkEntries.flatMap((a, idx) => {
//               let links = [];
//               try {
//                 const parsed = JSON.parse(a.external_link);
//                 links = Array.isArray(parsed) ? parsed : [parsed];
//               } catch (e) {
//                 links = [a.external_link];
//               }
//               return links.map((url, i) => ({ url, key: `${a.attachment_id || idx}-${i}` }));
//             });

//             if (fileAttachments.length === 0 && externalLinks.length === 0) {
//               return <div>No attachments added.</div>;
//             }

//             return (
//               <>
//                 {fileAttachments.length > 0 && (
//                   <div
//                     style={{
//                       display: 'flex',
//                       gap: 12,
//                       flexWrap: 'wrap',
//                       marginBottom: externalLinks.length > 0 ? 14 : 0,
//                     }}
//                   >
//                     {fileAttachments.map((file, index) => (
//                       <img
//                         key={file.attachment_id || index}
//                         src={file.file_url}
//                         alt="Attachment"
//                         style={{
//                           width: 90,
//                           height: 90,
//                           objectFit: 'cover',
//                           borderRadius: 10,
//                           border: '1px solid #ddd',
//                           cursor: 'pointer',
//                         }}
//                         onClick={() => window.open(file.file_url, '_blank')}
//                       />
//                     ))}
//                   </div>
//                 )}

//                 {externalLinks.length > 0 && (
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
//                     {externalLinks.map((link) => (
//                       <a
//                         key={link.key}
//                         href={link.url}
//                         target="_blank"
//                         rel="noreferrer"
//                         style={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: 8,
//                           fontSize: 13,
//                           color: 'var(--color-primary)',
//                           background: '#FAFAFC',
//                           borderRadius: 8,
//                           padding: '8px 10px',
//                           textDecoration: 'none',
//                           overflow: 'hidden',
//                           textOverflow: 'ellipsis',
//                           whiteSpace: 'nowrap',
//                         }}
//                       >
//                         <LinkIcon size={14} style={{ flexShrink: 0 }} />
//                         <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//                           {link.url}
//                         </span>
//                       </a>
//                     ))}
//                   </div>
//                 )}
//               </>
//             );
//           })()}
//         </Accordion>
//       </div>

//       <div className="form-footer">
//         <button
//           className="btn btn-outline"
//           style={{ border: '1px solid #130046' }}
//           onClick={() => setShowActivityModel(true)}
//         >
//           View Activity
//         </button>
//         <button
//           className="btn btn-primary"
//           style={{ background: 'linear-gradient(135deg,#130046 0%,#2F00AC 100%)' }}
//           onClick={() => setShowActionModel(true)}
//         >
//           Take Action
//         </button>
//       </div>

//       {/* Activity History Modal */}
//       {showActivityModel && (
//         <>
//           <div className="activity-overlay" onClick={() => setShowActivityModel(false)} />
//           <div className="activity-sheet">
//             <div className="activity-sheet-handle" />
//             <div className="activity-sheet-header">
//               <div className="activity-title">
//                 <History size={22} />
//                 <span>Activity History</span>
//               </div>
//               <button className="activity-close" onClick={() => setShowActivityModel(false)}>✕</button>
//             </div>
//             <div className="activity-sheet-content">
//               {loadingActivity ? (
//                 <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-ink-soft)' }}>
//                   Loading activity...
//                 </div>
//               ) : activityLogs.length > 0 ? (
//                 activityLogs.map((item, index) => (
//                   <div className="timeline-item" key={item.activity_id || index}>
//                     <div className="timeline-left">
//                       <span className={`timeline-dot ${index === 0 ? 'active' : ''}`} />
//                       {index !== activityLogs.length - 1 && <span className="timeline-line" />}
//                     </div>
//                     <div className="timeline-right">
//                       <div className="timeline-text">
//                         <strong>{item.remarks}</strong> by {item.EmployeeName}
//                       </div>
//                       <div className="timeline-time">{item.done_date}</div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-ink-soft)' }}>
//                   No activity history available.
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}

//       {/* Total Views Modal */}
//         {showTotalViews && (
//           <>
//             <div className="activity-overlay" onClick={() => setShowTotalViews(false)} />
//             <div className="activity-sheet">
//               <div className="activity-sheet-handle" />
//               <div className="activity-sheet-header">
//                 <div className="activity-title">
//                   <Eye size={22} />
//                   <span>Total View ({watchers.length})</span>
//                 </div>
//                 <button className="activity-close" onClick={() => setShowTotalViews(false)}>✕</button>
//               </div>
//               <div className="activity-sheet-content">
//                 {watchers.length === 0 ? (
//                   <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-ink-soft)' }}>
//                     No views yet.
//                   </div>
//                 ) : (
//                   watchers.map((w, index) => (
//                     <div
//                       key={w.executive_id || index}
//                       className="assign-block"
//                       style={{
//                         justifyContent: 'flex-start',
//                         background: '#FAFAFC',
//                         borderRadius: 8,
//                         padding: '10px 12px',
//                         marginBottom: 8,
//                       }}
//                     >
//                       <div className="mini-avatar" style={{ width: 34, height: 34, margin: 0, fontSize: 12 }}>
//                           {getInitials(w.executive_name)}
//                         </div>
//                         <div>
//                           <div className="assign-name">{w.executive_name}</div>
//                           <div style={{ fontSize: 11, color: 'var(--color-ink-soft)' }}>
//                             {w.viewed_at || w.time}
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             </>
//           )}

//       {/* Take Action Modal */}
//       {showActionModel && (
//         <>
//           <div className="activity-overlay" onClick={() => setShowActionModel(false)} />
//           <div className="activity-sheet">
//             <div className="activity-sheet-handle" />
//             <div className="activity-sheet-header">
//               <div className="activity-title">
//                 <CheckCircle2 size={22} />
//                 <span>Take Action</span>
//               </div>
//               <button className="activity-close" onClick={() => setShowActionModel(false)}>✕</button>
//             </div>
//             <div className="activity-sheet-content">
//               <div className="action-grid">
//                 <div
//                   className="action-tile edit"
//                   onClick={() => {
//                     setShowActionModel(false);
//                     navigate('/create-task', {
//                       state: {
//                         editMode: true,
//                         taskId: task.task_id,
//                       },
//                     });
//                   }}
//                 >
//                   <Edit3 size={18} />
//                   <span>Edit Task</span>
//                 </div>
//                 <div
//                   className="action-tile update"
//                   onClick={() => {
//                     setShowActionModel(false);
//                     setShowUpdateStatus(true);
//                   }}
//                 >
//                   <RefreshCcw size={18} />
//                   <span>Update Status</span>
//                 </div>
//                 <div
//                   className="action-tile comment"
//                   onClick={() => {
//                     setShowActionModel(false);
//                     setShowCommentModal(true);
//                   }}
//                 >
//                   <MessageSquarePlus size={18} />
//                   <span>Add Comment</span>
//                 </div>
//                 <div
//                   className="action-tile upload"
//                   onClick={() => {
//                     setShowActionModel(false);
//                     setShowUploadProof(true);
//                   }}
//                 >
//                   <UploadCloud size={18} />
//                   <span>Upload Proof</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {showAcceptModal && (
//           <>
//             <div
//               className="activity-overlay"
//               onClick={() => {
//                 if (!accepting) {
//                   setShowAcceptModal(false);
//                   setAcceptRemark("");
//                 }
//               }}
//             />

//             <div className="activity-sheet">
//               <div className="activity-sheet-handle" />

//               <div className="activity-sheet-header">
//                 <div className="activity-title">
//                   <CheckCircle2 size={22} color="#16A34A" />
//                   <span>Accept Task</span>
//                 </div>

//                 <button
//                   className="activity-close"
//                   disabled={accepting}
//                   onClick={() => {
//                     if (!accepting) {
//                       setShowAcceptModal(false);
//                       setAcceptRemark("");
//                     }
//                   }}
//                 >
//                   ✕
//                 </button>
//               </div>

//               <div className="activity-sheet-content">
//                 <div
//                   style={{
//                     display: "flex",
//                     gap: 10,
//                     alignItems: "flex-start",
//                     background: "#F0FDF4",
//                     border: "1px solid #BBF7D0",
//                     borderRadius: 12,
//                     padding: "12px 14px",
//                     marginBottom: 18,
//                   }}
//                 >
//                   <CheckCircle2 size={18} color="#16A34A" style={{ flexShrink: 0, marginTop: 1 }} />
//                   <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: "#166534" }}>
//                     You're about to accept this task. Once accepted, it will move into your active
//                     workload.
//                   </p>
//                 </div>

//                 <label
//                   style={{
//                     fontSize: 13,
//                     fontWeight: 700,
//                     marginBottom: 8,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     color: "#374151",
//                   }}
//                 >
//                   <span>
//                     Remark <span style={{ color: "#EF4444" }}>*</span>
//                   </span>
//                   <span style={{ fontWeight: 500, color: "#9CA3AF", fontSize: 12 }}>
//                     {acceptRemark.length}/200
//                   </span>
//                 </label>

//                 <textarea
//                   rows={4}
//                   maxLength={200}
//                   placeholder="Add a note about accepting this task..."
//                   value={acceptRemark}
//                   onChange={(e) => setAcceptRemark(e.target.value)}
//                   disabled={accepting}
//                   style={{
//                     width: "100%",
//                     resize: "none",
//                     border: "1px solid #E5E7EB",
//                     borderRadius: 12,
//                     padding: "10px 12px",
//                     fontSize: 14,
//                     fontFamily: "inherit",
//                     color: "#1F2937",
//                     outline: "none",
//                     boxSizing: "border-box",
//                     transition: "border-color 0.15s ease",
//                   }}
//                   onFocus={(e) => (e.target.style.borderColor = "#16A34A")}
//                   onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
//                 />

//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "flex-end",
//                     gap: 10,
//                     marginTop: 22,
//                   }}
//                 >
//                   <button
//                     className="btn btn-outline"
//                     disabled={accepting}
//                     onClick={() => {
//                       setShowAcceptModal(false);
//                       setAcceptRemark("");
//                     }}
//                     style={{ flex: "0 0 auto", minWidth: 96 }}
//                   >
//                     Cancel
//                   </button>

//                   <button
//                     className="btn btn-primary"
//                     disabled={accepting || !acceptRemark.trim()}
//                     onClick={handleAcceptTask}
//                     style={{
//                       flex: "0 0 auto",
//                       minWidth: 120,
//                       background: "linear-gradient(135deg, #16A34A 0%, #15803D 100%)",
//                       border: "none",
//                       opacity: accepting || !acceptRemark.trim() ? 0.6 : 1,
//                       cursor: accepting || !acceptRemark.trim() ? "not-allowed" : "pointer",
//                     }}
//                   >
//                     {accepting ? "Accepting..." : "Confirm Accept"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </>
//         )}

//       {showUploadProof && <UploadProof onClose={() => setShowUploadProof(false)} />}
//       {showUpdateStatus && (
//         <UpdateTaskStatus
//           taskId={task.task_id}
//           currentStatusId={getStatusIdFromTask(task)}
//           onClose={() => setShowUpdateStatus(false)}
//           onUpdated={(newStatusId) => {
//             setSelectedStatus(newStatusId);
//             // optionally refetch the task here
//           }}
//         />
//       )}
//       {showCommentModal && (
//         <CommentModal
//           taskTitle={title}
//           onClose={() => setShowCommentModal(false)}
//         />
//       )}


//     </div>
//   );
// }






import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown, Users, Calendar, FileBox, ListChecks, Settings, Paperclip,
  History, Edit3, RefreshCcw, MessageSquarePlus, UploadCloud, CheckCircle2,
  GitBranch, Layers, Plus, Eye, Link as LinkIcon, Loader2,
} from 'lucide-react';
import TopBar from './TopBar';
import api from '../data/api';
import toast from 'react-hot-toast';
import UploadProof from './task-actions/UploadProof';
import UpdateTaskStatus, { getStatusIdFromTask } from './task-actions/UpdateTaskStatus';
import CommentModal from './task-actions/CommentModal';
// import { tasks as seedTasks } from '../data/mockData';

const statusLabel = {
  ongoing: 'ONGOING',
  pending: 'PENDING',
  completed: 'COMPLETED',
  overdue: 'OVERDUE',
};

function Accordion({ id, title, icon: Icon, open, onToggle, children, badge }) {
  const isOpen = open === id;
  return (
    <div className={`accordion${isOpen ? ' open' : ''}`}>
      <button className="accordion-head" onClick={() => onToggle(isOpen ? null : id)}>
        <Icon size={16} color="var(--color-primary)" />
        <span style={{ flex: 1, textAlign: 'left' }}>{title}</span>
        {badge}
        <ChevronDown size={16} />
      </button>
      {isOpen && <div className="accordion-body">{children}</div>}
    </div>
  );
}

function getInitials(fullName = '') {
  if (!fullName) return 'U';
  const parts = fullName.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase();
}

export default function TaskDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Task now lives in local state (not a const derived once from router
  // state) so it can be updated in place after status changes, accepts,
  // proof uploads, etc. The router-state task (if any) is used as an
  // instant "skeleton" while the fresh copy loads from the server.
  const initialTask = state?.task || null;
  const [task, setTask] = useState(initialTask);
  const [refreshingTask, setRefreshingTask] = useState(false);

  // Stack of ancestor tasks. When you drill into a subtask we push the
  // current task here instead of navigating to a new route, so subtasks
  // reuse this exact same detail view (accept / status / comments /
  // proof / activity / attachments — everything). Popping the stack takes
  // you back up without leaving the page.
  const [taskStack, setTaskStack] = useState([]);

  const taskId = task?.task_id || initialTask?.task_id;

  // Pulls the latest copy of this task from the server and merges it in.
  // Called on mount (so refresh/deep-link doesn't show stale/blank data)
  // and again after any action that changes the task server-side.
  const refreshTask = useCallback(
    (id = taskId, { silent = false } = {}) => {
      if (!id) return;
      if (!silent) setRefreshingTask(true);

      // NOTE: adjust `operation` / payload here to match whatever your
      // backend actually exposes for fetching a single task. Reusing the
      // same `task-details` endpoint TaskList uses, filtered by task_id.
      api
        .post('task-details', { operation: 'list', task_id: id })
        .then(({ data: body }) => {
          if (body?.error) return;
          const list = Array.isArray(body?.data) ? body.data : [];
          const fresh = list.find((t) => (t.task_id || t.id) === id) || list[0];
          if (fresh) setTask(fresh);
        })
        .catch((err) => console.error('Failed to refresh task', err))
        .finally(() => setRefreshingTask(false));
    },
    [taskId],
  );

  useEffect(() => {
    if (taskId) refreshTask(taskId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [showTotalViews, setShowTotalViews] = useState(false);
  const [openSection, setOpenSection] = useState('subtask');
  const [showActivityModel, setShowActivityModel] = useState(false);
  const [showActionModel, setShowActionModel] = useState(false);
  const [showUploadProof, setShowUploadProof] = useState(false);
  const [showUpdateStatus, setShowUpdateStatus] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [activityLogs, setActivityLogs] = useState([]);
  const [loadingActivity, setLoadingActivity] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const [proofItems, setProofItems] = useState([]);
  const [loadingProof, setLoadingProof] = useState(false);

  // Drill into a subtask in-place: remember the current task as the
  // "parent" to come back to, switch the view to the subtask, close any
  // open modals/accordions from the previous task, and pull the subtask's
  // full details from the server.
  const openTask = (nextTask) => {
    if (!nextTask) return;
    setTaskStack((prev) => [...prev, task]);
    setTask(nextTask);
    setOpenSection('subtask');
    setShowTotalViews(false);
    setShowActivityModel(false);
    setShowActionModel(false);
    setShowUploadProof(false);
    setShowUpdateStatus(false);
    setShowCommentModal(false);
    setActivityLogs([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const nextId = nextTask.task_id || nextTask.id;
    if (nextId) refreshTask(nextId);
  };

  // Pop back up to the parent task we came from (still same page/route).
  const goToParentTask = () => {
    setTaskStack((prev) => {
      if (prev.length === 0) return prev;
      const nextStack = prev.slice(0, -1);
      const parentTask = prev[prev.length - 1];
      setTask(parentTask);
      setOpenSection('subtask');
      setShowTotalViews(false);
      setShowActivityModel(false);
      setShowActionModel(false);
      setShowUploadProof(false);
      setShowUpdateStatus(false);
      setShowCommentModal(false);
      setActivityLogs([]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const parentId = parentTask?.task_id || parentTask?.id;
      if (parentId) refreshTask(parentId, { silent: true });
      return nextStack;
    });
  };

  const handleTopBarBack = () => {
    if (taskStack.length > 0) {
      goToParentTask();
    } else {
      navigate(-1);
    }
  };

  // --- Everything below is a hook and MUST run unconditionally on every
  // render (Rules of Hooks) — the "task not found / still loading" guard
  // is applied further down, only around what's returned, not around
  // these declarations. ---

  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [acceptRemark, setAcceptRemark] = useState('');
  const [accepting, setAccepting] = useState(false);

  const currentStatus = task?.status_id ?? task?.status ?? task?.status_name;
  const isAccepted =
    Number(currentStatus) === 3 || String(currentStatus).toLowerCase() === 'accepted';

  const [taskAccepted, setTaskAccepted] = useState(isAccepted);

  // Re-sync "accepted" state and clear any leftover remark whenever the
  // displayed task changes (e.g. drilling into / back out of a subtask).
  useEffect(() => {
    setTaskAccepted(isAccepted);
    setAcceptRemark('');
    setShowAcceptModal(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskId]);

  const handleAcceptTask = async () => {
    if (!task) return;
    try {
      setAccepting(true);

      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');

      const payload = {
        task_id: task.task_id,
        status: "Accepted",
        executive_cd: userInfo.Employee_Cd,
        remark: acceptRemark,
      };

      const { data } = await api.post('/update-task-status', payload);

      if (data.error) {
        throw new Error(data.message);
      }

      toast.success(data.message || 'Task accepted successfully.');

      setTaskAccepted(true);
      setShowAcceptModal(false);
      setAcceptRemark('');
      refreshTask(); // pull the fresh status/activity from the server
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to accept task.');
    } finally {
      setAccepting(false);
    }
  };



  const fetchProof = useCallback(() => {
      if (!taskId) return;
      setLoadingProof(true);
      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
      api
        .post('task-proof', {
          operation: 'list',
          task_id: taskId,
          executive_id: userInfo.Employee_Cd,
        })
        .then(({ data: body }) => {
          if (!body?.error) setProofItems(Array.isArray(body.data) ? body.data : []);
        })
        .catch((err) => console.error('Failed to load proof', err))
        .finally(() => setLoadingProof(false));
    }, [taskId]);

    useEffect(() => {
      fetchProof();
    }, [fetchProof]);




  useEffect(() => {
    if (!showActivityModel || !task?.task_id) return;

    let cancelled = false;
    setLoadingActivity(true);

    api
      .post('get-task-activities', { task_id: task.task_id })
      .then(({ data: body }) => {
        if (!cancelled && !body?.error) {
          setActivityLogs(body.data || []);
        }
      })
      .catch((err) => console.error('Failed to load task activity', err))
      .finally(() => !cancelled && setLoadingActivity(false));

    return () => {
      cancelled = true;
    };
  }, [showActivityModel, taskId]);

  // All hooks have now run unconditionally above. Safe to bail out here.
  if (!task) {
    return (
      <div className="scroll-area">
        <TopBar title="Detail View" onBack={handleTopBarBack} />
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-ink-soft)' }}>
          {refreshingTask ? 'Loading task…' : 'Task not found.'}
        </div>
      </div>
    );
  }

  // Normalized fields for both API response & mock data.
  const title = task.task_title || task.title || 'Untitled Task';
  const description = task.task_description || task.description || 'No description provided.';
  const statusKey = (task.status_name || task.status || 'pending').toString().toLowerCase();
  const badgeText = task.status_name || statusLabel[statusKey] || statusKey.toUpperCase();
  const statusCardStyle =
    statusKey === 'assigned'
      ? { borderLeft: '4px solid #0891B2', boxShadow: '0 2px 10px rgba(8, 145, 178, 0.08)' }
      : statusKey === 'submitted for review' || statusKey === 'submitted'
        ? { borderLeft: '4px solid #4F46E5', boxShadow: '0 2px 10px rgba(79, 70, 229, 0.08)' }
        : statusKey === 'approved'
          ? { borderLeft: '4px solid #15803D', boxShadow: '0 2px 10px rgba(21, 128, 61, 0.08)' }
          : statusKey === 'rejected'
            ? { borderLeft: '4px solid #B91C1C', boxShadow: '0 2px 10px rgba(185, 28, 28, 0.08)' }
            : statusKey === 'pending'
              ? { borderLeft: '4px solid #C2410C', boxShadow: '0 2px 10px rgba(194, 65, 12, 0.08)' }
              : statusKey === 'completed'
                ? { borderLeft: '4px solid #15803D', boxShadow: '0 2px 10px rgba(21, 128, 61, 0.08)' }
                : statusKey === 'draft'
                  ? { borderLeft: '4px solid #6B7280', boxShadow: '0 2px 10px rgba(107, 114, 128, 0.08)' } 
                  : statusKey === 'overdue'
                    ? { borderLeft: '4px solid #DC2626', boxShadow: '0 2px 10px rgba(220, 38, 38, 0.08)' }
                    : statusKey === 'in progress'
                      ? { borderLeft: '4px solid #2563EB', boxShadow: '0 2px 10px rgba(37, 99, 235, 0.08)' }
                      : statusKey === 'on hold'
                        ? { borderLeft: '4px solid #F59E0B', boxShadow: '0 2px 10px rgba(245, 158, 11, 0.08)' }
                        : statusKey === 'cancelled'
                          ? { borderLeft: '4px solid #9CA3AF', boxShadow: '0 2px 10px rgba(156, 163, 175, 0.08)' }
                          : statusKey === 'failed'
                            ? { borderLeft: '4px solid #EF4444', boxShadow: '0 2px 10px rgba(239, 68, 68, 0.08)' }
                            


              : undefined;
  const badgeStyle =
    statusKey === 'assigned'
      ? { background: '#DFF6FF', color: '#0891B2', border: '1px solid #DFF6FF' }
      : statusKey === 'submitted for review' || statusKey === 'submitted'
        ? { background: '#EDF1FF', color: '#4F46E5', border: '1px solid #EDF1FF' }
        : statusKey === 'approved'
          ? { background: '#EDFFF1', color: '#15803D', border: '1px solid #EDFFF1' }
          : statusKey === 'rejected'
            ? { background: '#FFEDED', color: '#B91C1C', border: '1px solid #FFEDED' }
            : statusKey === 'pending'
              ? { background: '#FFF7ED', color: '#C2410C', border: '1px solid #FFF7ED' }
              : statusKey === 'completed'
                ? { background: '#EDFFF1', color: '#15803D', border: '1px solid #EDFFF1' }
                : statusKey === 'draft'
                  ? { background: '#ECECEC', color: '#64748B', border: '1px solid #ECECEC' }
                  : statusKey === 'overdue'
                    ? { background: '#FFEDED', color: '#DC2626', border: '1px solid #FFEDED' }
                    : statusKey === 'in progress'
                      ? { background: '#EFF6FF', color: '#2563EB', border: '1px solid #EFF6FF' }
              : undefined;

  const startDate = task.start_date || '-';
  const dueDate = task.target_date || '-';
  const estimateHrs = task.estimate_hrs || task.start_time || '0';
  const requiredDays = task.required_days || '0';

  const projectName = task.ProjectName || task.project || '—';
  const DepartmentName = task.DepartmentName || '—';
  const clientCategory = task.client_category || '—';
  const clientName = task.ClientName || '—';
  const taskTypeName = task.task_type_name || task.Task_Name || task.category || '—';
  const priority = task.priority || '—';

  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');

  // Assignment fields — pulled from correct API keys
  const createdByName = task.added_by_name || '-';
  const reviewers = Array.isArray(task.reviewers) ? task.reviewers : [];
  const assignees = Array.isArray(task.primary_assignees)
    ? task.primary_assignees
    : Array.isArray(task.assignees)
    ? task.assignees
    : [];

  // Subtasks / Dependant tasks
  const watchers = Array.isArray(task.watchers) ? task.watchers : [];
  const subtasks = Array.isArray(task.subtasks) ? task.subtasks : [];
  const dependantTasks = Array.isArray(task.dependant_tasks) ? task.dependant_tasks : [];
  const pendingSubtaskCount = subtasks.filter(
    (s) => (s.status_name || s.status || '').toString().toLowerCase() === 'pending',
  ).length;

  return (
    <div className="scroll-area">
      <TopBar title="Detail View" onBack={handleTopBarBack} />

      <div className="detail-body">
        {taskStack.length > 0 && (
          <button
            onClick={goToParentTask}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: '#F0EEFF',
              border: '1px solid #DCD6FF',
              borderRadius: 10,
              padding: '8px 12px',
              marginBottom: 10,
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--color-primary)',
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
            }}
          >
            ← Back to {taskStack[taskStack.length - 1]?.task_title || taskStack[taskStack.length - 1]?.title || 'Parent Task'}
          </button>
        )}
        <div className={`task-card task-${statusKey}`} style={{ position: 'relative', ...statusCardStyle }}>
          {refreshingTask && (
            <div
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 11,
                color: 'var(--color-ink-soft)',
              }}
            >
              <Loader2 size={12} className="spin" />
              Updating…
            </div>
          )}
          <div className="task-card-top">
            <div className="task-title">{title}</div>
            <span className={`badge badge-${statusKey}`} style={badgeStyle}>{badgeText}</span>
          </div>
          <p className="detail-hero-desc">{description}</p>
          <div style={{ margin: '10px 0', fontSize: 13 }}>
            <span style={{ color: 'var(--color-ink-soft)', fontWeight: 600 }}>Priority</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#DC2626',
                  display: 'inline-block',
                }}
              />
              <span style={{ fontWeight: 700 }}>{priority}</span>
            </div>
          </div>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, cursor: 'pointer' }}
            onClick={() => setShowTotalViews(true)}
          >
            <Eye size={14} color="var(--color-ink-soft)" />
            <span style={{ fontSize: 12, color: 'var(--color-ink-soft)', fontWeight: 600 }}>
              Total Views: {watchers.length}
            </span>
          </div>
          <button
            className="start-btn"
            disabled={accepting || taskAccepted}
            onClick={() => setShowAcceptModal(true)}
          >
            {taskAccepted ? 'Task Accepted' : 'Accept Task'}
          </button>
        </div>

        {/* Subtask */}
        {taskStack.length === 0 && (
        <Accordion
          id="subtask"
          title={`Subtask (${subtasks.length})`}
          icon={Layers}
          open={openSection}
          onToggle={setOpenSection}
          badge={
            pendingSubtaskCount > 0 && (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#DC2626',
                  background: '#FEE2E2',
                  padding: '2px 8px',
                  borderRadius: 12,
                  marginRight: 8,
                }}
              >
                {pendingSubtaskCount} PENDING
              </span>
            )
          }
         >
          <button
            className="btn btn-outline"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              border: '1px dashed var(--color-primary)',
              color: 'var(--color-primary)',
              fontWeight: 600,
              marginBottom: 12,
            }}
            onClick={() => navigate('/create-task', { state: { parentTaskId: task.task_id, isSubtask: true } })}
          >
            <Plus size={16} />
            Add Subtask
          </button>

          {subtasks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 12, color: 'var(--color-ink-soft)', fontSize: 13 }}>
              No subtasks added.
            </div>
          ) : (
            subtasks.map((sub, index) => {
              const subStatus = (sub.status_name || sub.status || 'pending').toString().toLowerCase();
              return (
                <div
                  key={sub.task_id || index}
                  className={`subtask-item subtask-${subStatus}`}
                  style={{
                    borderLeft: `3px solid ${
                      subStatus === 'completed' ? '#16A34A' : subStatus === 'overdue' ? '#DC2626' : '#F59E0B'
                    }`,
                    background: '#FAFAFC',
                    borderRadius: 8,
                    padding: '10px 12px',
                    marginBottom: 8,
                    cursor: 'pointer',
                  }}
                  onClick={() => openTask(sub)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontWeight: 700, fontSize: 13, flex: 1, paddingRight: 8 }}>
                      {sub.task_title || sub.title}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/create-task', {
                            state: {
                              editMode: true,
                              taskId: sub.task_id || sub.Task_Cd,
                            },
                          });
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: 2,
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                        title="Edit Subtask"
                      >
                        <Edit3 size={14} />
                      </button>

                      <span className={`badge badge-${subStatus}`} style={{ fontSize: 10 }}>
                        {statusLabel[subStatus] || subStatus.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--color-ink-soft)',
                      marginTop: 4,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Desc: {sub.task_description || sub.description || '—'}
                  </div>
                </div>
              );
            })
          )}
        </Accordion>
        )}

        {/* Assignment */}
        <Accordion id="assignment" title="Assignment" icon={Users} open={openSection} onToggle={setOpenSection}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, marginBottom: 6 }}>Created By</div>
            <div className="assign-block">
              <div className="mini-avatar" style={{ width: 34, height: 34, margin: 0, fontSize: 12 }}>
                {getInitials(createdByName)}
              </div>
              <div className="assign-name">{createdByName}</div>
            </div>
          </div>

          {reviewers.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, marginBottom: 6 }}>Reviewer</div>
              {reviewers.map((reviewer, index) => (
                <div key={reviewer.assigned_id || index} className="assign-block" style={{ marginBottom: 8 }}>
                  <div className="mini-avatar" style={{ width: 34, height: 34, margin: 0, fontSize: 12 }}>
                    {getInitials(reviewer.executive_name)}
                  </div>
                  <div className="assign-name">{reviewer.executive_name}</div>
                </div>
              ))}
            </div>
          )}

          {assignees.length > 0 && (
            <div>
              <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, marginBottom: 6 }}>Assign To</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                {assignees.map((user, index) => (
                  <div
                    key={user.assigned_id || index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      background: '#F8F8FC',
                      padding: '4px 8px',
                      borderRadius: 20,
                    }}
                  >
                    <div className="mini-avatar" style={{ width: 30, height: 30, margin: 0, fontSize: 11 }}>
                      {getInitials(user.executive_name)}
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{user.executive_name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Accordion>

        {/* Schedule */}
        <Accordion id="schedule" title="Schedule" icon={Calendar} open={openSection} onToggle={setOpenSection}>
          <div className="schedule-card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="schedule-item">
              <div className="schedule-label">Start Date</div>
              <div className="schedule-date">{startDate}</div>
            </div>
            <div className="schedule-arrow">→</div>
            <div className="schedule-item end">
              <div className="schedule-label">Due Date</div>
              <div className="schedule-date">{dueDate}</div>
            </div>
          </div>

          <div className="duration-section">
            <div className="duration-item">
              <div className="duration-label">Estimated Duration</div>
              <div className="duration-value">{estimateHrs} Hours</div>
            </div>

            <div className="duration-item">
              <div className="duration-label">Estimated Days</div>
              <div className="duration-value">{requiredDays} Days</div>
            </div>
          </div>
        </Accordion>

        {/* Project Details */}
        <Accordion id="project" title="Project Details" icon={FileBox} open={openSection} onToggle={setOpenSection}>
          <div className="detail-row">
            <span className="k">Client</span>
            <span className="v">{clientName}</span>
          </div>
          <div className="detail-row">
            <span className="k">Project</span>
            <span className="v">{projectName}</span>
          </div>
          <div className="detail-row">
            <span className="k">Department</span>
            <span className="v">{DepartmentName}</span>
          </div>
          <div className="detail-row">
            <span className="k">Category</span>
            <span className="v">{clientCategory}</span>
          </div>
          <div className="detail-row">
            <span className="k">Task Type</span>
            <span className="v">{taskTypeName}</span>
          </div>
          <div className="detail-row">
            <span className="k">Priority</span>
            <span className="v">{priority}</span>
          </div>
        </Accordion>

        {/* Instructions */}
        <Accordion id="instructions" title="Instructions" icon={ListChecks} open={openSection} onToggle={setOpenSection}>
          {description}
        </Accordion>

        {/* Task Settings */}
        <Accordion id="settings" title="Task Settings" icon={Settings} open={openSection} onToggle={setOpenSection}>
          <div className="detail-row">
            <span className="k">Proof Required</span>
            <span className="v" style={{ color: task.proof_required == 1 ? '#16A34A' : '#DC2626', fontWeight: 700 }}>
              {task.proof_required == 1 ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="detail-row">
            <span className="k">Approval Required</span>
            <span
              className="v"
              style={{ color: task.is_approval_required == 1 ? '#16A34A' : '#DC2626', fontWeight: 700 }}
            >
              {task.is_approval_required == 1 ? 'Yes' : 'No'}
            </span>
          </div>
        </Accordion>

        {/* Attachments */}
        <Accordion id="attachments" title="Attachments" icon={Paperclip} open={openSection} onToggle={setOpenSection}>
          {(() => {
            const attachments = Array.isArray(task.attachments) ? task.attachments : [];
            const fileAttachments = attachments.filter((a) => a.file_url);
            const linkEntries = attachments.filter((a) => a.external_link);

            const externalLinks = linkEntries.flatMap((a, idx) => {
              let links = [];
              try {
                const parsed = JSON.parse(a.external_link);
                links = Array.isArray(parsed) ? parsed : [parsed];
              } catch (e) {
                links = [a.external_link];
              }
              return links.map((url, i) => ({ url, key: `${a.attachment_id || idx}-${i}` }));
            });

            if (fileAttachments.length === 0 && externalLinks.length === 0) {
              return <div>No attachments added.</div>;
            }

            return (
              <>
                {fileAttachments.length > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      gap: 12,
                      flexWrap: 'wrap',
                      marginBottom: externalLinks.length > 0 ? 14 : 0,
                    }}
                  >
                    {fileAttachments.map((file, index) => (
                      <img
                        key={file.attachment_id || index}
                        src={file.file_url}
                        alt="Attachment"
                        style={{
                          width: 90,
                          height: 90,
                          objectFit: 'cover',
                          borderRadius: 10,
                          border: '1px solid #ddd',
                          cursor: 'pointer',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewImage(file.file_url);
                        }}
                      />
                    ))}
                  </div>
                )}

                {externalLinks.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {externalLinks.map((link) => (
                      <a
                        key={link.key}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: 13,
                          color: 'var(--color-primary)',
                          background: '#FAFAFC',
                          borderRadius: 8,
                          padding: '8px 10px',
                          textDecoration: 'none',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <LinkIcon size={14} style={{ flexShrink: 0 }} />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {link.url}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </>
            );
          })()}
        </Accordion>

        {/* Proof */}
            <Accordion id="proof" title={`Proof (${proofItems.length})`} icon={UploadCloud} open={openSection} onToggle={setOpenSection}>
              {loadingProof ? (
                  <div style={{ textAlign: 'center', padding: 12 }}>
                    Loading proof...
                  </div>
                  ) : proofItems.length === 0 ? (
                  <div>No proof submitted yet.</div>
                  ) : (
                  proofItems.map((item) => {
                    // Image Proof
                    if (item.proof_url) {
                      return (
                        <img
                          key={item.task_proof_id}
                          src={item.proof_url}
                          alt="Proof"
                          style={{
                            width: 90,
                            height: 90,
                            objectFit: 'cover',
                            borderRadius: 10,
                            border: '1px solid #ddd',
                            cursor: 'pointer',
                            marginRight: 8,
                            marginBottom: 8,
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewImage(item.proof_url);
                          }}
                        />
                      );
                    }

                    // Reference URL
                    if (item.reference_url) {
                      return (
                        <a
                          key={item.task_proof_id}
                          href={item.reference_url}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontSize: 13,
                            color: 'var(--color-primary)',
                            background: '#FAFAFC',
                            borderRadius: 8,
                            padding: '8px 10px',
                            marginBottom: 8,
                            textDecoration: 'none',
                          }}
                        >
                          <LinkIcon size={14} />
                          {item.reference_url}
                        </a>
                      );
                    }

                    return null;
                  })
                  )}
            </Accordion>
      </div>

      <div className="form-footer">
        <button
          className="btn btn-outline"
          style={{ border: '1px solid #130046' }}
          onClick={() => setShowActivityModel(true)}
        >
          View Activity
        </button>
        <button
          className="btn btn-primary"
          style={{ background: 'linear-gradient(135deg,#130046 0%,#2F00AC 100%)' }}
          onClick={() => setShowActionModel(true)}
        >
          Take Action
        </button>
      </div>

      {/* Activity History Modal */}
      {showActivityModel && (
        <>
          <div className="activity-overlay" onClick={() => setShowActivityModel(false)} />
          <div className="activity-sheet">
            <div className="activity-sheet-handle" />
            <div className="activity-sheet-header">
              <div className="activity-title">
                <History size={22} />
                <span>Activity History</span>
              </div>
              <button className="activity-close" onClick={() => setShowActivityModel(false)}>✕</button>
            </div>
            <div className="activity-sheet-content">
              {loadingActivity ? (
                <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-ink-soft)' }}>
                  Loading activity...
                </div>
              ) : activityLogs.length > 0 ? (
                activityLogs.map((item, index) => (
                  <div className="timeline-item" key={item.activity_id || index}>
                    <div className="timeline-left">
                      <span className={`timeline-dot ${index === 0 ? 'active' : ''}`} />
                      {index !== activityLogs.length - 1 && <span className="timeline-line" />}
                    </div>
                    <div className="timeline-right">
                      <div className="timeline-text">
                        <strong>{item.remarks}</strong> by {item.EmployeeName}
                      </div>
                      <div className="timeline-time">{item.done_date}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-ink-soft)' }}>
                  No activity history available.
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Total Views Modal */}
      {showTotalViews && (
        <>
          <div className="activity-overlay" onClick={() => setShowTotalViews(false)} />
          <div className="activity-sheet">
            <div className="activity-sheet-handle" />
            <div className="activity-sheet-header">
              <div className="activity-title">
                <Eye size={22} />
                <span>Total View ({watchers.length})</span>
              </div>
              <button className="activity-close" onClick={() => setShowTotalViews(false)}>✕</button>
            </div>
            <div className="activity-sheet-content">
              {watchers.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-ink-soft)' }}>
                  No views yet.
                </div>
              ) : (
                watchers.map((w, index) => (
                  <div
                    key={w.executive_id || index}
                    className="assign-block"
                    style={{
                      justifyContent: 'flex-start',
                      background: '#FAFAFC',
                      borderRadius: 8,
                      padding: '10px 12px',
                      marginBottom: 8,
                    }}
                  >
                    <div className="mini-avatar" style={{ width: 34, height: 34, margin: 0, fontSize: 12 }}>
                      {getInitials(w.executive_name)}
                    </div>
                    <div>
                      <div className="assign-name">{w.executive_name}</div>
                      <div style={{ fontSize: 11, color: 'var(--color-ink-soft)' }}>
                        {w.viewed_at || w.time}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}

      {/* Take Action Modal */}
      {showActionModel && (
        <>
          <div className="activity-overlay" onClick={() => setShowActionModel(false)} />
          <div className="activity-sheet">
            <div className="activity-sheet-handle" />
            <div className="activity-sheet-header">
              <div className="activity-title">
                <CheckCircle2 size={22} />
                <span>Take Action</span>
              </div>
              <button className="activity-close" onClick={() => setShowActionModel(false)}>✕</button>
            </div>
            <div className="activity-sheet-content">
              <div className="action-grid">
                <div
                  className="action-tile edit"
                  onClick={() => {
                    setShowActionModel(false);
                    navigate('/create-task', {
                      state: {
                        editMode: true,
                        taskId: task.task_id,
                      },
                    });
                  }}
                >
                  <Edit3 size={18} />
                  <span>Edit Task</span>
                </div>
                <div
                  className="action-tile update"
                  onClick={() => {
                    setShowActionModel(false);
                    setShowUpdateStatus(true);
                  }}
                >
                  <RefreshCcw size={18} />
                  <span>Update Status</span>
                </div>
                <div
                  className="action-tile comment"
                  onClick={() => {
                    setShowActionModel(false);
                    setShowCommentModal(true);
                  }}
                >
                  <MessageSquarePlus size={18} />
                  <span>Add Comment</span>
                </div>
                <div
                  className="action-tile upload"
                  onClick={() => {
                    setShowActionModel(false);
                    setShowUploadProof(true);
                  }}
                >
                  <UploadCloud size={18} />
                  <span>Upload Proof</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {showAcceptModal && (
        <>
          <div
            className="activity-overlay"
            onClick={() => {
              if (!accepting) {
                setShowAcceptModal(false);
                setAcceptRemark('');
              }
            }}
          />

          <div className="activity-sheet">
            <div className="activity-sheet-handle" />

            <div className="activity-sheet-header">
              <div className="activity-title">
                <CheckCircle2 size={22} color="#16A34A" />
                <span>Accept Task</span>
              </div>

              <button
                className="activity-close"
                disabled={accepting}
                onClick={() => {
                  if (!accepting) {
                    setShowAcceptModal(false);
                    setAcceptRemark('');
                  }
                }}
              >
                ✕
              </button>
            </div>

            <div className="activity-sheet-content">
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  background: '#F0FDF4',
                  border: '1px solid #BBF7D0',
                  borderRadius: 12,
                  padding: '12px 14px',
                  marginBottom: 18,
                }}
              >
                <CheckCircle2 size={18} color="#16A34A" style={{ flexShrink: 0, marginTop: 1 }} />
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: '#166534' }}>
                  You're about to accept this task. Once accepted, it will move into your active
                  workload.
                </p>
              </div>

              <label
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 8,
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#374151',
                }}
              >
                <span>
                  Remark <span style={{ color: '#EF4444' }}>*</span>
                </span>
                <span style={{ fontWeight: 500, color: '#9CA3AF', fontSize: 12 }}>
                  {acceptRemark.length}/200
                </span>
              </label>

              <textarea
                rows={4}
                maxLength={200}
                placeholder="Add a note about accepting this task..."
                value={acceptRemark}
                onChange={(e) => setAcceptRemark(e.target.value)}
                disabled={accepting}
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
                  transition: 'border-color 0.15s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#16A34A')}
                onBlur={(e) => (e.target.style.borderColor = '#E5E7EB')}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
                <button
                  className="btn btn-outline"
                  disabled={accepting}
                  onClick={() => {
                    setShowAcceptModal(false);
                    setAcceptRemark('');
                  }}
                  style={{ flex: '0 0 auto', minWidth: 96 }}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-primary"
                  disabled={accepting || !acceptRemark.trim()}
                  onClick={handleAcceptTask}
                  style={{
                    flex: '0 0 auto',
                    minWidth: 120,
                    background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
                    border: 'none',
                    opacity: accepting || !acceptRemark.trim() ? 0.6 : 1,
                    cursor: accepting || !acceptRemark.trim() ? 'not-allowed' : 'pointer',
                  }}
                >
                  {accepting ? 'Accepting...' : 'Confirm Accept'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {previewImage && (
        <>
          <div
            onClick={() => setPreviewImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.75)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
              boxSizing: 'border-box',
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPreviewImage(null);
              }}
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: 'none',
                background: '#fff',
                color: '#111',
                fontSize: 22,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10000,
              }}
            >
              ×
            </button>

            <img
              src={previewImage}
              alt="Preview"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '95vw',
                maxHeight: '90vh',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: 12,
                boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
                background: '#fff',
              }}
            />
          </div>
        </>
      )}

      {showUploadProof && (
        <UploadProof
          taskId={task.task_id}
          onClose={() => setShowUploadProof(false)}
          onUploaded={() => {
            refreshTask();
            fetchProof();
          }}
        />
      )}
     {showUpdateStatus && (
        <UpdateTaskStatus
          taskId={task.task_id}
          currentStatusId={getStatusIdFromTask(task)}
          isApprovalRequired={task.is_approval_required == 1}
          proofRequired={task.proof_required == 1}
          isProofUploaded={task.is_task_proof_upload == 1}
          onClose={() => setShowUpdateStatus(false)}
          onUpdated={(newStatusId) => {
            setTask((prev) => (prev ? { ...prev, status_id: newStatusId } : prev));
            refreshTask(task.task_id, { silent: true });
          }}
          onRequireProof={() => {
            // Close the status sheet and hand off straight to Upload Proof.
            setShowUpdateStatus(false);
            setShowUploadProof(true);
          }}
        />
      )}
      {showCommentModal && (
        <CommentModal
          taskId={task.task_id}  
          taskTitle={title}
          onClose={() => setShowCommentModal(false)}
          onCommented={() => refreshTask()}
        />
      )}
    </div>
  );
}