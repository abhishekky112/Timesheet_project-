// import { useState, useMemo, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   ChevronLeft,
//   Search,
//   SlidersHorizontal,
//   User,
//   Clock,
//   Calendar,
//   Image as ImageIcon,
//   ChevronUp,
//   ChevronDown,
//   X,
//   CheckCircle2,
//   AlertCircle,
//   Check,
// } from 'lucide-react';
// import Select from 'react-select';
// import api from '../data/api';
// import '../styles/verification.css';

// const selectStyles = {
//   control: (base, state) => ({
//     ...base,
//     minHeight: 44,
//     borderRadius: 12,
//     borderColor: state.isFocused ? 'var(--color-primary)' : 'var(--color-border)',
//     boxShadow: 'none',
//     '&:hover': { borderColor: 'var(--color-primary)' },
//   }),
//   placeholder: (base) => ({ ...base, color: 'var(--color-ink-soft)', fontSize: 14 }),
//   singleValue: (base) => ({ ...base, color: 'var(--color-ink)', fontSize: 14 }),
//   menuPortal: (base) => ({ ...base, zIndex: 9999 }),
//   option: (base, state) => ({
//     ...base,
//     fontSize: 14,
//     backgroundColor: state.isSelected
//       ? 'var(--color-primary)'
//       : state.isFocused
//         ? 'var(--color-primary-soft, #f2eefe)'
//         : 'transparent',
//     color: state.isSelected ? '#fff' : 'var(--color-ink)',
//   }),
// };

// // Date formatter helper for filter chips (e.g. 2026-03-10 -> 10/03/2026)
// function formatDateForChip(dateStr) {
//   if (!dateStr) return '';
//   const parts = dateStr.split('-');
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return dateStr;
// }

// // Initial Mock Verification Dataset
// const INITIAL_VERIFICATION_TASKS = [
//   {
//     id: 'v1',
//     title: 'Create an Web UI for Task Entry',
//     status: 'pending', // Waiting Review
//     completedBy: 'John D.',
//     assignedBy: 'Sarah K.',
//     completedAt: '18 Jul, 10:30 AM',
//     dueDate: '18 Jul',
//     photosCount: 3,
//     videoCount: 1,
//     defaultExpanded: true,
//     department: 'UI/UX Design',
//     priority: 'High',
//     proofMedia: [
//       { id: 'p1', type: 'photo', url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80', caption: 'Task Entry Screen Mockup' },
//       { id: 'p2', type: 'photo', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80', caption: 'Form Controls & Inputs' },
//       { id: 'p3', type: 'photo', url: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&auto=format&fit=crop&q=80', caption: 'Responsive Layout' },
//       { id: 'v1', type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4', caption: 'Form Interaction Recording' },
//     ],
//   },
//   {
//     id: 'v2',
//     title: 'Create an Web UI for Task Entry',
//     status: 'pending', // Waiting Review
//     completedBy: 'John D.',
//     assignedBy: 'Sarah K.',
//     completedAt: '18 Jul, 11:15 AM',
//     dueDate: '18 Jul',
//     photosCount: 3,
//     videoCount: 1,
//     defaultExpanded: false,
//     department: 'Frontend Engineering',
//     priority: 'High',
//     proofMedia: [
//       { id: 'p4', type: 'photo', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80', caption: 'Frontend Dashboard Specs' },
//       { id: 'p5', type: 'photo', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80', caption: 'Source Code Review' },
//     ],
//   },
//   {
//     id: 'v3',
//     title: 'Create an Web UI for Task Entry',
//     status: 'approved', // Approved
//     completedBy: 'John D.',
//     assignedBy: 'Sarah K.',
//     completedAt: '17 Jul, 04:30 PM',
//     dueDate: '17 Jul',
//     photosCount: 2,
//     videoCount: 1,
//     defaultExpanded: false,
//     department: 'Quality Assurance',
//     priority: 'Medium',
//     proofMedia: [
//       { id: 'p6', type: 'photo', url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80', caption: 'QA Verification Checklist' },
//     ],
//   },
//   {
//     id: 'v4',
//     title: 'Create an Web UI for Task Entry',
//     status: 'approved', // Approved
//     completedBy: 'John D.',
//     assignedBy: 'Sarah K.',
//     completedAt: '16 Jul, 02:10 PM',
//     dueDate: '16 Jul',
//     photosCount: 4,
//     videoCount: 0,
//     defaultExpanded: false,
//     department: 'UI Design',
//     priority: 'Low',
//     proofMedia: [
//       { id: 'p7', type: 'photo', url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80', caption: 'Final Design Assets' },
//     ],
//   },
//   {
//     id: 'v5',
//     title: 'Warehouse Safety & Conveyor Line Audit',
//     status: 'pending', // Waiting Review
//     completedBy: 'Robert M.',
//     assignedBy: 'Sarah K.',
//     completedAt: '18 Jul, 09:45 AM',
//     dueDate: '18 Jul',
//     photosCount: 5,
//     videoCount: 1,
//     defaultExpanded: false,
//     department: 'Safety & Audit',
//     priority: 'High',
//     proofMedia: [
//       { id: 'p8', type: 'photo', url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80', caption: 'Conveyor Line Inspection' },
//     ],
//   },
//   {
//     id: 'v6',
//     title: 'HVAC Calibration & Air Filter Replacement',
//     status: 'pending', // Waiting Review
//     completedBy: 'Alex T.',
//     assignedBy: 'Michael B.',
//     completedAt: '18 Jul, 08:20 AM',
//     dueDate: '18 Jul',
//     photosCount: 2,
//     videoCount: 0,
//     defaultExpanded: false,
//     department: 'Facilities',
//     priority: 'Medium',
//     proofMedia: [
//       { id: 'p9', type: 'photo', url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80', caption: 'New Filter Installed' },
//     ],
//   },
//   {
//     id: 'v7',
//     title: 'Emergency Lighting System Battery Check',
//     status: 'pending', // Waiting Review
//     completedBy: 'Elena R.',
//     assignedBy: 'Sarah K.',
//     completedAt: '17 Jul, 05:15 PM',
//     dueDate: '18 Jul',
//     photosCount: 3,
//     videoCount: 1,
//     defaultExpanded: false,
//     department: 'Maintenance',
//     priority: 'High',
//     proofMedia: [
//       { id: 'p10', type: 'photo', url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&auto=format&fit=crop&q=80', caption: 'Battery Voltage Log' },
//     ],
//   },
//   {
//     id: 'v8',
//     title: 'Line B Sensor Re-alignment & Test Run',
//     status: 'approved', // Approved
//     completedBy: 'David K.',
//     assignedBy: 'Michael B.',
//     completedAt: '15 Jul, 04:00 PM',
//     dueDate: '15 Jul',
//     photosCount: 2,
//     videoCount: 1,
//     defaultExpanded: false,
//     department: 'Engineering',
//     priority: 'Medium',
//     proofMedia: [
//       { id: 'p11', type: 'photo', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80', caption: 'Sensor Alignment Check' },
//     ],
//   },
//   {
//     id: 'v9',
//     title: 'Fire Suppression Pressure Gauge Check',
//     status: 'rejected', // Needs Revision
//     completedBy: 'John D.',
//     assignedBy: 'Sarah K.',
//     completedAt: '14 Jul, 11:30 AM',
//     dueDate: '14 Jul',
//     photosCount: 1,
//     videoCount: 0,
//     defaultExpanded: false,
//     department: 'Safety',
//     priority: 'High',
//     proofMedia: [],
//   },
//   {
//     id: 'v10',
//     title: 'Clean Room Particle Count Verification',
//     status: 'rejected', // Needs Revision
//     completedBy: 'Lisa V.',
//     assignedBy: 'Michael B.',
//     completedAt: '13 Jul, 02:45 PM',
//     dueDate: '13 Jul',
//     photosCount: 2,
//     videoCount: 0,
//     defaultExpanded: false,
//     department: 'Compliance',
//     priority: 'Low',
//     proofMedia: [],
//   },
// ];

// export default function TaskVerification() {
//   const navigate = useNavigate();

//   const [tasks, setTasks] = useState(INITIAL_VERIFICATION_TASKS);
//   const [activeTab, setActiveTab] = useState('all'); // 'all', 'waiting', 'approved'
//   const [searchQuery, setSearchQuery] = useState('');
//   const [expandedCardIds, setExpandedCardIds] = useState(
//     new Set(INITIAL_VERIFICATION_TASKS.filter((t) => t.defaultExpanded).map((t) => t.id))
//   );

//   // Filter Drawer State
//   const [showFilterModal, setShowFilterModal] = useState(false);
//   const bodyOverflowRef = useRef(document.body.style.overflow);

//   // --- Filter state: all empty on page open ---
//   const [fromDate, setFromDate] = useState('');
//   const [toDate, setToDate] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedClient, setSelectedClient] = useState(null);
//   const [selectedProject, setSelectedProject] = useState(null);
//   const [selectedPriority, setSelectedPriority] = useState(null);
//   const [selectedStatus, setSelectedStatus] = useState(null);
//   const [selectedTaskType, setSelectedTaskType] = useState(null);
//   const [selectedAssignedBy, setSelectedAssignedBy] = useState(null);
//   const [selectedAssignedTo, setSelectedAssignedTo] = useState(null);

//   useEffect(() => {
//     if (showFilterModal) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = bodyOverflowRef.current;
//     }

//     return () => {
//       document.body.style.overflow = bodyOverflowRef.current;
//     };
//   }, [showFilterModal]);

//   // User Options for Assigned By / Assigned To
//   const userOptions = [
//     { value: 'Shailesh Narayan Phadke', label: 'Shailesh Narayan Phadke' },
//     { value: 'Rajesh Kumar', label: 'Rajesh Kumar' },
//     { value: 'John Doe', label: 'John Doe' },
//     { value: 'Jack', label: 'Jack' },
//     { value: 'Admin', label: 'Admin' },
//   ];

//   // --- Dropdown Option Lists ({ value, label }) ---
//   const [categoryOptions, setCategoryOptions] = useState([]);
//   const [clientOptions, setClientOptions] = useState([]);
//   const [projectOptions, setProjectOptions] = useState([]);
//   const [priorityOptions, setPriorityOptions] = useState([]);
//   const [taskTypeOptions, setTaskTypeOptions] = useState([]);
//   const [statusOptions, setStatusOptions] = useState([]);

//   // --- Dropdown Loading Flags ---
//   const [loadingCategories, setLoadingCategories] = useState(false);
//   const [loadingClients, setLoadingClients] = useState(false);
//   const [loadingProjects, setLoadingProjects] = useState(false);
//   const [loadingPriorities, setLoadingPriorities] = useState(false);
//   const [loadingTaskTypes, setLoadingTaskTypes] = useState(false);
//   const [loadingStatuses, setLoadingStatuses] = useState(false);

//   // Load Dropdown options on mount
//   useEffect(() => {
//     // 1. Client Categories
//     setLoadingCategories(true);
//     api.post('get-client-cat-dd', { operation: 'ClientCategory' })
//       .then(({ data: body }) => {
//         if (body?.status) {
//           setCategoryOptions(
//             (body.data ?? []).map((c) => ({ value: c.ClientCategory, label: c.ClientCategory }))
//           );
//         }
//       })
//       .catch((err) => {
//         console.error('Failed to load categories', err);
//         setCategoryOptions([
//           { value: 'UI/UX Design', label: 'UI/UX Design' },
//           { value: 'Frontend Engineering', label: 'Frontend Engineering' },
//           { value: 'Quality Assurance', label: 'Quality Assurance' },
//           { value: 'Safety & Audit', label: 'Safety & Audit' },
//         ]);
//       })
//       .finally(() => setLoadingCategories(false));

//     // 2. Priorities
//     setLoadingPriorities(true);
//     api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Priority' })
//       .then(({ data: body }) => {
//         if (body?.data) {
//           setPriorityOptions(
//             (body.data ?? []).map((p) => ({ value: p.DID, label: p.Dvalue }))
//           );
//         }
//       })
//       .catch((err) => {
//         console.error('Failed to load priorities', err);
//         setPriorityOptions([
//           { value: 'High', label: 'High' },
//           { value: 'Medium', label: 'Medium' },
//           { value: 'Low', label: 'Low' },
//         ]);
//       })
//       .finally(() => setLoadingPriorities(false));

//     // 3. Task Types
//     setLoadingTaskTypes(true);
//     api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Task' })
//       .then(({ data: body }) => {
//         if (body?.data) {
//           setTaskTypeOptions(
//             (body.data ?? []).map((t) => ({ value: t.OfficeTask_Cd, label: t.Task_Name }))
//           );
//         }
//       })
//       .catch((err) => {
//         console.error('Failed to load task types', err);
//         setTaskTypeOptions([
//           { value: 'Timesheet', label: 'Timesheet' },
//           { value: 'Audit', label: 'Audit' },
//           { value: 'Maintenance', label: 'Maintenance' },
//           { value: 'Development', label: 'Development' },
//         ]);
//       })
//       .finally(() => setLoadingTaskTypes(false));

//     // 4. Statuses
//     setLoadingStatuses(true);
//     api.post('get-dropdown-data')
//       .then(({ data: body }) => {
//         if (body?.status) {
//           setStatusOptions(
//             (body.data?.status ?? []).map((item) => ({
//               value: item.status_id,
//               label: item.statusname,
//             }))
//           );
//         }
//       })
//       .catch((err) => console.error('Failed to load statuses', err))
//       .finally(() => setLoadingStatuses(false));
//   }, []);

//   // Cascading dropdowns: Category -> Clients / Projects
//   useEffect(() => {
//     if (!selectedCategory) {
//       setClientOptions([]);
//       setProjectOptions([]);
//       setSelectedClient(null);
//       setSelectedProject(null);
//       return;
//     }

//     setSelectedClient(null);
//     setSelectedProject(null);

//     setLoadingClients(true);
//     setLoadingProjects(true);

//     api.post('get-client-cat-dd', { operation: 'Client', ClientCat: selectedCategory.value })
//       .then(({ data: body }) => {
//         if (body?.status) {
//           setClientOptions(
//             (body.data ?? []).map((c) => ({ value: c.Client_Cd, label: c.ClientName }))
//           );
//         }
//       })
//       .catch((err) => {
//         console.error('Failed to load clients', err);
//         setClientOptions([
//           { value: 'Client Alpha', label: 'Client Alpha' },
//           { value: 'Client Beta', label: 'Client Beta' },
//         ]);
//       })
//       .finally(() => setLoadingClients(false));

//     api.post('get-client-cat-dd', { operation: 'Project', ClientCat: selectedCategory.value })
//       .then(({ data: body }) => {
//         if (body?.status) {
//           setProjectOptions(
//             (body.data ?? []).map((p) => ({ value: p.Project_Cd, label: p.ProjectName }))
//           );
//         }
//       })
//       .catch((err) => {
//         console.error('Failed to load projects', err);
//         setProjectOptions([
//           { value: 'Project One', label: 'Project One' },
//           { value: 'Project Two', label: 'Project Two' },
//         ]);
//       })
//       .finally(() => setLoadingProjects(false));
//   }, [selectedCategory]);

//   function handleResetFilters() {
//     setFromDate('');
//     setToDate('');
//     setSelectedCategory(null);
//     setSelectedClient(null);
//     setSelectedProject(null);
//     setSelectedPriority(null);
//     setSelectedStatus(null);
//     setSelectedTaskType(null);
//     setSelectedAssignedBy(null);
//     setSelectedAssignedTo(null);
//   }

//   // Active filter chips list
//   const activeChips = useMemo(() => {
//     const chips = [];

//     // Date Range
//     if (fromDate && toDate) {
//       chips.push({
//         id: 'date-range',
//         label: `${formatDateForChip(fromDate)} - ${formatDateForChip(toDate)}`,
//         onRemove: () => {
//           setFromDate('');
//           setToDate('');
//         },
//       });
//     } else if (fromDate) {
//       chips.push({
//         id: 'from-date',
//         label: `From: ${formatDateForChip(fromDate)}`,
//         onRemove: () => setFromDate(''),
//       });
//     } else if (toDate) {
//       chips.push({
//         id: 'to-date',
//         label: `To: ${formatDateForChip(toDate)}`,
//         onRemove: () => setToDate(''),
//       });
//     }

//     // Task Type
//     if (selectedTaskType) {
//       chips.push({
//         id: 'task-type',
//         label: selectedTaskType.label || selectedTaskType.value,
//         onRemove: () => setSelectedTaskType(null),
//       });
//     }

//     // Category
//     if (selectedCategory) {
//       chips.push({
//         id: 'category',
//         label: selectedCategory.label || selectedCategory.value,
//         onRemove: () => setSelectedCategory(null),
//       });
//     }

//     // Client
//     if (selectedClient) {
//       chips.push({
//         id: 'client',
//         label: selectedClient.label || selectedClient.value,
//         onRemove: () => setSelectedClient(null),
//       });
//     }

//     // Project
//     if (selectedProject) {
//       chips.push({
//         id: 'project',
//         label: selectedProject.label || selectedProject.value,
//         onRemove: () => setSelectedProject(null),
//       });
//     }

//     // Priority
//     if (selectedPriority) {
//       chips.push({
//         id: 'priority',
//         label: selectedPriority.label || selectedPriority.value,
//         onRemove: () => setSelectedPriority(null),
//       });
//     }

//     // Status
//     if (selectedStatus) {
//       chips.push({
//         id: 'status',
//         label: selectedStatus.label || selectedStatus.value,
//         onRemove: () => setSelectedStatus(null),
//       });
//     }

//     // Assigned By
//     if (selectedAssignedBy) {
//       chips.push({
//         id: 'assigned-by',
//         label: `By: ${selectedAssignedBy.label || selectedAssignedBy.value}`,
//         onRemove: () => setSelectedAssignedBy(null),
//       });
//     }

//     // Assigned To
//     if (selectedAssignedTo) {
//       chips.push({
//         id: 'assigned-to',
//         label: `To: ${selectedAssignedTo.label || selectedAssignedTo.value}`,
//         onRemove: () => setSelectedAssignedTo(null),
//       });
//     }

//     return chips;
//   }, [
//     fromDate,
//     toDate,
//     selectedCategory,
//     selectedClient,
//     selectedProject,
//     selectedTaskType,
//     selectedPriority,
//     selectedStatus,
//     selectedAssignedBy,
//     selectedAssignedTo,
//   ]);

//   // Dynamic tab counts calculation
//   const counts = useMemo(() => {
//     const allCount = tasks.length;
//     const waitingCount = tasks.filter((t) => t.status === 'pending').length;
//     const approvedCount = tasks.filter((t) => t.status === 'approved').length;
//     return { all: allCount, waiting: waitingCount, approved: approvedCount };
//   }, [tasks]);

//   // Filtered task list
//   const filteredTasks = useMemo(() => {
//     return tasks.filter((t) => {
//       // Tab filter
//       if (activeTab === 'waiting' && t.status !== 'pending') return false;
//       if (activeTab === 'approved' && t.status !== 'approved') return false;

//       // Filter: Category / Department
//       if (selectedCategory?.value) {
//         const catVal = selectedCategory.value.toLowerCase();
//         const taskDept = (t.department || t.category || '').toLowerCase();
//         if (!taskDept.includes(catVal)) return false;
//       }

//       // Filter: Status
//       if (selectedStatus?.label) {
//         const statLabel = selectedStatus.label.toLowerCase();
//         if (statLabel === 'pending' && t.status !== 'pending') return false;
//         if (statLabel === 'verified' && t.status !== 'approved') return false;
//         if (statLabel === 'completed' && t.status !== 'approved' && t.status !== 'completed') return false;
//       }

//       // Filter: Assigned By
//       if (selectedAssignedBy?.value) {
//         const byVal = selectedAssignedBy.value.toLowerCase();
//         const taskBy = (t.assignedBy || t.createdBy || '').toLowerCase();
//         if (!taskBy.includes(byVal)) return false;
//       }

//       // Filter: Assigned To
//       if (selectedAssignedTo?.value) {
//         const toVal = selectedAssignedTo.value.toLowerCase();
//         const taskTo = (t.completedBy || t.leadAssignee || '').toLowerCase();
//         if (!taskTo.includes(toVal)) return false;
//       }

//       // Search query
//       if (searchQuery.trim() !== '') {
//         const q = searchQuery.toLowerCase();
//         const matchesTitle = t.title.toLowerCase().includes(q);
//         const matchesCompleted = t.completedBy.toLowerCase().includes(q);
//         const matchesAssigned = t.assignedBy.toLowerCase().includes(q);
//         const matchesDept = (t.department || '').toLowerCase().includes(q);
//         return matchesTitle || matchesCompleted || matchesAssigned || matchesDept;
//       }

//       return true;
//     });
//   }, [
//     tasks,
//     activeTab,
//     searchQuery,
//     selectedCategory,
//     selectedStatus,
//     selectedAssignedBy,
//     selectedAssignedTo,
//   ]);

//   // Expand / Collapse card toggle
//   function toggleExpandCard(id) {
//     setExpandedCardIds((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) {
//         next.delete(id);
//       } else {
//         next.add(id);
//       }
//       return next;
//     });
//   }

//   // Take Action button click — no status change, no color update
//   function handleTakeAction(task) {
//     // Intentionally left empty: clicking "Take Action" should not change
//     // the task status or trigger any color/badge changes.
//   }

//   return (
//     <div className="verification-shell">
//       {/* ----------------- STICKY HEADER AREA ----------------- */}
//       <div className="verification-sticky-header">
//         {/* Header Bar */}
//         <header className="verification-header">
//           <button
//             className="verification-back-btn"
//             onClick={() => navigate(-1)}
//             aria-label="Go back"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <h1 className="verification-header-title">Task Verification</h1>
//           <div style={{ width: 36 }} /> {/* Spacer to center title */}
//         </header>

//         {/* Search & Filter Row */}
//         <div className="verification-search-container">
//           <div className="verification-search-box">
//             <Search size={18} color="#7C788D" />
//             <input
//               type="text"
//               className="verification-search-input"
//               placeholder="Search task..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//             {searchQuery && (
//               <button
//                 onClick={() => setSearchQuery('')}
//                 style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
//               >
//                 <X size={16} color="#7C788D" />
//               </button>
//             )}
//           </div>
//           <button
//             className="verification-filter-btn"
//             onClick={() => setShowFilterModal(true)}
//             aria-label="Filter tasks"
//           >
//             <SlidersHorizontal size={18} />
//           </button>
//         </div>

//         {/* Active Filter Tags / Chips Row */}
//         {activeChips.length > 0 && (
//           <div className="verification-chips-bar">
//             {activeChips.map((chip) => (
//               <div className="verification-chip" key={chip.id}>
//                 <span>{chip.label}</span>
//                 <button
//                   className="verification-chip-remove"
//                   onClick={chip.onRemove}
//                   aria-label={`Remove filter ${chip.label}`}
//                 >
//                   <X size={13} color="#E14E5F" />
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Filter Tabs / Pills */}
//         <div className="verification-tabs-bar">
//           <button
//             className={`verification-tab-pill ${activeTab === 'all' ? 'active' : ''}`}
//             onClick={() => setActiveTab('all')}
//           >
//             All({counts.all})
//           </button>
//           <button
//             className={`verification-tab-pill ${activeTab === 'waiting' ? 'active' : ''}`}
//             onClick={() => setActiveTab('waiting')}
//           >
//             Waiting Review({counts.waiting})
//           </button>
//           <button
//             className={`verification-tab-pill ${activeTab === 'approved' ? 'active' : ''}`}
//             onClick={() => setActiveTab('approved')}
//           >
//             Approved({counts.approved})
//           </button>
//         </div>
//       </div>

//       {/* ----------------- SCROLLABLE TASK VERIFICATION LIST ----------------- */}
//       <div className="verification-list">
//         {filteredTasks.length === 0 ? (
//           <div className="verification-empty">
//             <AlertCircle size={32} color="#9C98B0" />
//             <p>No verification tasks found matching your filter.</p>
//           </div>
//         ) : (
//           filteredTasks.map((task) => {
//             const isExpanded = expandedCardIds.has(task.id);
//             const isPending = task.status === 'pending';
//             const isApproved = task.status === 'approved';

//             return (
//               <div className="verification-card" key={task.id}>
//                 {/* Left Colored Vertical Accent */}
//                 <div
//                   className={`verification-card-accent ${isPending
//                       ? 'accent-pending'
//                       : isApproved
//                         ? 'accent-approved'
//                         : 'accent-rejected'
//                     }`}
//                 />

//                 {/* Card Header (Title & Status Badge) */}
//                 <div className="verification-card-header">
//                   <h2 className="verification-card-title">{task.title}</h2>
//                   <span
//                     className={`verification-status-badge ${isPending
//                         ? 'badge-pending'
//                         : isApproved
//                           ? 'badge-approved'
//                           : 'badge-rejected'
//                       }`}
//                   >
//                     • {task.status === 'pending' ? 'PENDING' : task.status.toUpperCase()}
//                   </span>
//                 </div>

//                 {/* Card Details Grid */}
//                 <div className="verification-details-grid">
//                   <div className="verification-detail-item">
//                     <span className="verification-detail-label">Completed By</span>
//                     <span className="verification-detail-value">
//                       <User size={14} color="#7C788D" />
//                       {task.completedBy}
//                     </span>
//                   </div>

//                   <div className="verification-detail-item">
//                     <span className="verification-detail-label">Assigned By</span>
//                     <span className="verification-detail-value">
//                       <User size={14} color="#7C788D" />
//                       {task.assignedBy}
//                     </span>
//                   </div>

//                   {/* Expanded Additional Details */}
//                   {isExpanded && (
//                     <>
//                       <div className="verification-detail-item">
//                         <span className="verification-detail-label">Completed At</span>
//                         <span className="verification-detail-value">
//                           <Clock size={14} color="#7C788D" />
//                           {task.completedAt}
//                         </span>
//                       </div>

//                       <div className="verification-detail-item">
//                         <span className="verification-detail-label">Due Date</span>
//                         <span className="verification-detail-value">
//                           <Calendar size={14} color="#7C788D" />
//                           {task.dueDate}
//                         </span>
//                       </div>
//                     </>
//                   )}
//                 </div>

//                 {/* Proof Attachments Section (Visible when expanded) - Clickable without modal popups */}
//                 {isExpanded && (
//                   <div
//                     className="verification-proof-box"
//                   >
//                     <div className="verification-proof-left">
//                       <ImageIcon size={18} color="#25164E" />
//                       <span>Proof Attachments</span>
//                     </div>
//                     <div className="verification-proof-right">
//                       <span className="proof-tag-pill">{task.photosCount} Photos</span>
//                       {task.videoCount > 0 && (
//                         <span className="proof-tag-pill">{task.videoCount} Video</span>
//                       )}
//                     </div>
//                   </div>
//                 )}

//                 {/* Expand / Collapse Toggle Button */}
//                 <button
//                   className="verification-toggle-btn"
//                   onClick={() => toggleExpandCard(task.id)}
//                 >
//                   <span>{isExpanded ? 'Show Less' : 'Show More'}</span>
//                   {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
//                 </button>

//                 {/* Action Button */}
//                 <div className="verification-action-btn-wrap">
//                   <button
//                     className="verification-action-btn"
//                     onClick={() => handleTakeAction(task)}
//                   >
//                     Take Action
//                   </button>
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {/* ----------------- SIDEBAR FILTER DRAWER (SAME AS TASKS PAGE) ----------------- */}
//       <div
//         className={`filter-overlay ${showFilterModal ? 'show' : ''}`}
//         onClick={() => setShowFilterModal(false)}
//       />

//       <div className={`filter-sidebar ${showFilterModal ? 'show' : ''}`}>
//         <div className="filter-header">
//           <h3>Filters</h3>
//           <button className="filter-close" onClick={() => setShowFilterModal(false)}>✕</button>
//         </div>

//         <div className="filter-content">
//           <div className="filter-group">
//             <label>From Date</label>
//             <input
//               type="date"
//               className="field-input"
//               value={fromDate}
//               onChange={(e) => setFromDate(e.target.value)}
//             />
//           </div>

//           <div className="filter-group">
//             <label>To Date</label>
//             <input
//               type="date"
//               className="field-input"
//               value={toDate}
//               onChange={(e) => setToDate(e.target.value)}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Category</label>
//             <Select
//               styles={selectStyles}
//               options={categoryOptions}
//               value={selectedCategory}
//               onChange={setSelectedCategory}
//               isLoading={loadingCategories}
//               isClearable
//               placeholder="All Categories"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Client</label>
//             <Select
//               styles={selectStyles}
//               options={clientOptions}
//               value={selectedClient}
//               onChange={setSelectedClient}
//               isLoading={loadingClients}
//               isDisabled={!selectedCategory}
//               isClearable
//               placeholder={selectedCategory ? 'All Clients' : 'Select Category First'}
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Project</label>
//             <Select
//               styles={selectStyles}
//               options={projectOptions}
//               value={selectedProject}
//               onChange={setSelectedProject}
//               isLoading={loadingProjects}
//               isDisabled={!selectedCategory}
//               isClearable
//               placeholder={selectedCategory ? 'All Projects' : 'Select Category First'}
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Priority</label>
//             <Select
//               styles={selectStyles}
//               options={priorityOptions}
//               value={selectedPriority}
//               onChange={setSelectedPriority}
//               isLoading={loadingPriorities}
//               isClearable
//               placeholder="All Priorities"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Status</label>
//             <Select
//               styles={selectStyles}
//               options={statusOptions}
//               value={selectedStatus}
//               onChange={setSelectedStatus}
//               isLoading={loadingStatuses}
//               isClearable
//               placeholder="All Status"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Task Type</label>
//             <Select
//               styles={selectStyles}
//               options={taskTypeOptions}
//               value={selectedTaskType}
//               onChange={setSelectedTaskType}
//               isLoading={loadingTaskTypes}
//               isClearable
//               placeholder="All Types"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Assigned By</label>
//             <Select
//               styles={selectStyles}
//               options={userOptions}
//               value={selectedAssignedBy}
//               onChange={setSelectedAssignedBy}
//               isClearable
//               placeholder="Select Assigned By"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div className="filter-group">
//             <label>Assigned To</label>
//             <Select
//               styles={selectStyles}
//               options={userOptions}
//               value={selectedAssignedTo}
//               onChange={setSelectedAssignedTo}
//               isClearable
//               placeholder="Select Assigned To"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>
//         </div>

//         <div className="filter-footer">
//           <button className="btn btn-outline" onClick={handleResetFilters}>
//             Reset
//           </button>

//           <button
//             className="btn btn-primary"
//             style={{ background: 'linear-gradient(135deg,#130046,#2F00AC)' }}
//             onClick={() => setShowFilterModal(false)}
//           >
//             Apply
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }













import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Search,
  SlidersHorizontal,
  User,
  Clock,
  Calendar,
  Image as ImageIcon,
  ChevronUp,
  ChevronDown,
  X,
  CheckCircle2,
  AlertCircle,
  Check,
  Loader2,
} from 'lucide-react';
import Select from 'react-select';
import toast from 'react-hot-toast';
import api from '../data/api';
import ImagePreviewModal from '../components/Imagepreviewmodal';
import '../styles/verification.css';

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 12,
    borderColor: state.isFocused ? 'var(--color-primary)' : 'var(--color-border)',
    boxShadow: 'none',
    '&:hover': { borderColor: 'var(--color-primary)' },
  }),
  placeholder: (base) => ({ ...base, color: 'var(--color-ink-soft)', fontSize: 14 }),
  singleValue: (base) => ({ ...base, color: 'var(--color-ink)', fontSize: 14 }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
  option: (base, state) => ({
    ...base,
    fontSize: 14,
    backgroundColor: state.isSelected
      ? 'var(--color-primary)'
      : state.isFocused
        ? 'var(--color-primary-soft, #f2eefe)'
        : 'transparent',
    color: state.isSelected ? '#fff' : 'var(--color-ink)',
  }),
};

// Date formatter helper for filter chips (e.g. 2026-03-10 -> 10/03/2026)
function formatDateForChip(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
}

const VIDEO_EXT_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;

function isVideoUrl(url = '') {
  return VIDEO_EXT_RE.test(url);
}

// task_status / review_status come back as free-text ("Approved",
// "Rejected", "Assigned", "Pending", ...). Bucket them into the 3 accent
// colors the card design already supports.
function normalizeStatus(raw) {
  const s = (raw || '').toString().toLowerCase();
  if (s.includes('approve')) return 'approved';
  if (s.includes('reject')) return 'rejected';
  return 'pending';
}

// Builds the proof media list from the API's `attachments` + `proofs`
// arrays, tagging each item as photo/video by its file extension.
function buildProofMedia(item) {
  const raw = [
    ...(Array.isArray(item.attachments) ? item.attachments : []),
    ...(Array.isArray(item.proofs) ? item.proofs : []),
  ];
  return raw
    .map((a) => {
      const url = a.attachment_url || a.file_url || a.external_link;
      if (!url) return null;
      return {
        id: a.attachment_id || a.proof_id || url,
        type: isVideoUrl(url) ? 'video' : 'photo',
        url,
        caption: a.caption || '',
      };
    })
    .filter(Boolean);
}

// Maps one row of `task-verification-list`'s `data.list` into the shape the
// card UI already expects.
function mapVerificationTask(item) {
  const proofMedia = buildProofMedia(item);
  return {
    id: item.task_id, // task_id is unique per row; task_review_id is "0" (falsy-looking but truthy string) for every not-yet-reviewed task, so it can't be used as the key
    reviewId: item.task_review_id,
    taskId: item.task_id,
    title: item.task_title || 'Untitled Task',
    status: normalizeStatus(item.task_status || item.review_status),
    statusLabel: (item.task_status || item.review_status || 'Pending').toString(),
    completedBy: item.assigned_to_name || '—',
    assignedBy: item.assigned_by_name || '—',
    completedAt: item.completed_at || item.reviewed_at || '—',
    dueDate: item.due_date || '—',
    department: item.ProjectName || item.ClientName || '',
    priority: item.priority_name || '',
    photosCount: proofMedia.filter((m) => m.type === 'photo').length,
    videoCount: proofMedia.filter((m) => m.type === 'video').length,
    proofMedia,
  };
}

const TAB_API_MAP = { all: 'all', waiting: 'waiting_review', approved: 'approved' };
const DATA_PER_PAGE = 20;

export default function TaskVerification() {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');

  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [tabCounts, setTabCounts] = useState({ all: 0, waiting_review: 0, approved: 0 });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [activeTab, setActiveTab] = useState('all'); // 'all', 'waiting', 'approved'
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCardIds, setExpandedCardIds] = useState(new Set());

  // Image/photo proof preview (video proofs open in a new tab instead, since
  // there's no video-capable preview component available here).
  const [previewUrl, setPreviewUrl] = useState(null);

  // Filter Drawer State
  const [showFilterModal, setShowFilterModal] = useState(false);
  const bodyOverflowRef = useRef(document.body.style.overflow);

  // --- Filter state: all empty on page open ---
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPriority, setSelectedPriority] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedTaskType, setSelectedTaskType] = useState(null);
  const [selectedAssignedBy, setSelectedAssignedBy] = useState(null);
  const [selectedAssignedTo, setSelectedAssignedTo] = useState(null);

  useEffect(() => {
    if (showFilterModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = bodyOverflowRef.current;
    }

    return () => {
      document.body.style.overflow = bodyOverflowRef.current;
    };
  }, [showFilterModal]);

  // Assigned By / Assigned To — each has its own dedicated endpoint.
  const [assignedByOptions, setAssignedByOptions] = useState([]);
  const [loadingAssignedBy, setLoadingAssignedBy] = useState(false);
  const [assignedToOptions, setAssignedToOptions] = useState([]);
  const [loadingAssignedTo, setLoadingAssignedTo] = useState(false);

  useEffect(() => {
    // Assigned By list
    setLoadingAssignedBy(true);
    api.post('get-assign-by-list')
      .then(({ data: body }) => {
        if (body?.data) {
          setAssignedByOptions(
            (body.data ?? []).map((item) => ({
              value: item.assigned_by,
              label: item.EmployeeName,
            }))
          );
        }
      })
      .catch((err) => console.error('Failed to load assigned by list', err))
      .finally(() => setLoadingAssignedBy(false));

    // Assigned To list
    setLoadingAssignedTo(true);
    api.post('get-assign-to-list')
      .then(({ data: body }) => {
        if (body?.data) {
          setAssignedToOptions(
            (body.data ?? []).map((item) => ({
              value: item.executive_id,
              label: item.EmployeeName,
            }))
          );
        }
      })
      .catch((err) => console.error('Failed to load assigned to list', err))
      .finally(() => setLoadingAssignedTo(false));
  }, []);

  // --- Dropdown Option Lists ({ value, label }) ---
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [clientOptions, setClientOptions] = useState([]);
  const [projectOptions, setProjectOptions] = useState([]);
  const [priorityOptions, setPriorityOptions] = useState([]);
  const [taskTypeOptions, setTaskTypeOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);

  // --- Dropdown Loading Flags ---
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingPriorities, setLoadingPriorities] = useState(false);
  const [loadingTaskTypes, setLoadingTaskTypes] = useState(false);
  const [loadingStatuses, setLoadingStatuses] = useState(false);

  // Load Dropdown options on mount
  useEffect(() => {
    // 1. Client Categories
    setLoadingCategories(true);
    api.post('get-client-cat-dd', { operation: 'ClientCategory' })
      .then(({ data: body }) => {
        if (body?.status) {
          setCategoryOptions(
            (body.data ?? []).map((c) => ({ value: c.ClientCategory, label: c.ClientCategory }))
          );
        }
      })
      .catch((err) => {
        console.error('Failed to load categories', err);
        setCategoryOptions([
          { value: 'UI/UX Design', label: 'UI/UX Design' },
          { value: 'Frontend Engineering', label: 'Frontend Engineering' },
          { value: 'Quality Assurance', label: 'Quality Assurance' },
          { value: 'Safety & Audit', label: 'Safety & Audit' },
        ]);
      })
      .finally(() => setLoadingCategories(false));

    // 2. Priorities
    setLoadingPriorities(true);
    api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Priority' })
      .then(({ data: body }) => {
        if (body?.data) {
          setPriorityOptions(
            (body.data ?? []).map((p) => ({ value: p.DID, label: p.Dvalue }))
          );
        }
      })
      .catch((err) => {
        console.error('Failed to load priorities', err);
        setPriorityOptions([
          { value: 'High', label: 'High' },
          { value: 'Medium', label: 'Medium' },
          { value: 'Low', label: 'Low' },
        ]);
      })
      .finally(() => setLoadingPriorities(false));

    // 3. Task Types
    setLoadingTaskTypes(true);
    api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Task' })
      .then(({ data: body }) => {
        if (body?.data) {
          setTaskTypeOptions(
            (body.data ?? []).map((t) => ({ value: t.OfficeTask_Cd, label: t.Task_Name }))
          );
        }
      })
      .catch((err) => {
        console.error('Failed to load task types', err);
        setTaskTypeOptions([
          { value: 'Timesheet', label: 'Timesheet' },
          { value: 'Audit', label: 'Audit' },
          { value: 'Maintenance', label: 'Maintenance' },
          { value: 'Development', label: 'Development' },
        ]);
      })
      .finally(() => setLoadingTaskTypes(false));

    // 4. Statuses
    setLoadingStatuses(true);
    api.post('get-dropdown-data')
      .then(({ data: body }) => {
        if (body?.status) {
          setStatusOptions(
            (body.data?.status ?? []).map((item) => ({
              value: item.status_id,
              label: item.statusname,
            }))
          );
        }
      })
      .catch((err) => console.error('Failed to load statuses', err))
      .finally(() => setLoadingStatuses(false));
  }, []);

  // Cascading dropdowns: Category -> Clients / Projects
  useEffect(() => {
    if (!selectedCategory) {
      setClientOptions([]);
      setProjectOptions([]);
      setSelectedClient(null);
      setSelectedProject(null);
      return;
    }

    setSelectedClient(null);
    setSelectedProject(null);

    setLoadingClients(true);
    setLoadingProjects(true);

    api.post('get-client-cat-dd', { operation: 'Client', ClientCat: selectedCategory.value })
      .then(({ data: body }) => {
        if (body?.status) {
          setClientOptions(
            (body.data ?? []).map((c) => ({ value: c.Client_Cd, label: c.ClientName }))
          );
        }
      })
      .catch((err) => {
        console.error('Failed to load clients', err);
        setClientOptions([
          { value: 'Client Alpha', label: 'Client Alpha' },
          { value: 'Client Beta', label: 'Client Beta' },
        ]);
      })
      .finally(() => setLoadingClients(false));

    api.post('get-client-cat-dd', { operation: 'Project', ClientCat: selectedCategory.value })
      .then(({ data: body }) => {
        if (body?.status) {
          setProjectOptions(
            (body.data ?? []).map((p) => ({ value: p.Project_Cd, label: p.ProjectName }))
          );
        }
      })
      .catch((err) => {
        console.error('Failed to load projects', err);
        setProjectOptions([
          { value: 'Project One', label: 'Project One' },
          { value: 'Project Two', label: 'Project Two' },
        ]);
      })
      .finally(() => setLoadingProjects(false));
  }, [selectedCategory]);


  const requestIdRef = useRef(0);

  const fetchVerificationList = useCallback(
    (pageToLoad = 1, { append = false } = {}) => {
      const requestId = ++requestIdRef.current;
      setLoadingTasks(true);
      const payload = {
        tab: TAB_API_MAP[activeTab] || 'all',
        reviewer_id: "",
        from_date: fromDate || '',
        to_date: toDate || '',
        client_id: selectedClient?.value || '',
        project_id: selectedProject?.value || '',
        status: selectedStatus?.value || '',
        priority: selectedPriority?.value || '',
        category_cd: selectedCategory?.value || '',
        task_type: selectedTaskType?.value || '',
        assigned_by: selectedAssignedBy?.value || '',
        assigned_to: selectedAssignedTo?.value || '',
        page_no: pageToLoad,
        data_per_page: DATA_PER_PAGE,
      };

      api
        .post('task-verification-list', payload)
        .then(({ data: body }) => {
          // A newer request has since started — drop this stale response
          // instead of letting it clobber/duplicate the current list.
          if (requestId !== requestIdRef.current) return;

          if (body?.error) {
            toast.error(body.message || 'Failed to load verification tasks.');
            return;
          }
          const list = Array.isArray(body?.data?.list) ? body.data.list : [];
          const mapped = list.map(mapVerificationTask);

          setTasks((prev) => {
            const merged = append ? [...prev, ...mapped] : mapped;
            // Defensive de-dupe by id in case the backend returns an
            // overlapping row (e.g. a task with multiple review rounds).
            const seen = new Set();
            return merged.filter((t) => {
              if (seen.has(t.id)) return false;
              seen.add(t.id);
              return true;
            });
          });
          setTabCounts(body?.data?.tabs || { all: 0, waiting_review: 0, approved: 0 });
          setTotalPages(body?.data?.total_pages || 1);
          setPage(pageToLoad);
        })
        .catch((err) => {
          if (requestId !== requestIdRef.current) return;
          console.error('Failed to load verification list', err);
          toast.error(err.response?.data?.message || 'Failed to load verification tasks.');
        })
        .finally(() => {
          if (requestId === requestIdRef.current) setLoadingTasks(false);
        });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      activeTab,
      fromDate,
      toDate,
      selectedClient,
      selectedProject,
      selectedStatus,
      selectedPriority,
      selectedCategory,
      selectedTaskType,
      selectedAssignedBy,
      selectedAssignedTo,
    ],
  );

  // Re-fetch page 1 whenever the tab or any server-side filter changes.
  useEffect(() => {
    fetchVerificationList(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    activeTab,
    fromDate,
    toDate,
    selectedClient,
    selectedProject,
    selectedStatus,
    selectedPriority,
    selectedCategory,
    selectedTaskType,
    selectedAssignedBy,
    selectedAssignedTo,
  ]);

  function handleResetFilters() {
    setFromDate('');
    setToDate('');
    setSelectedCategory(null);
    setSelectedClient(null);
    setSelectedProject(null);
    setSelectedPriority(null);
    setSelectedStatus(null);
    setSelectedTaskType(null);
    setSelectedAssignedBy(null);
    setSelectedAssignedTo(null);
  }

  // Active filter chips list
  const activeChips = useMemo(() => {
    const chips = [];

    // Date Range
    if (fromDate && toDate) {
      chips.push({
        id: 'date-range',
        label: `${formatDateForChip(fromDate)} - ${formatDateForChip(toDate)}`,
        onRemove: () => {
          setFromDate('');
          setToDate('');
        },
      });
    } else if (fromDate) {
      chips.push({
        id: 'from-date',
        label: `From: ${formatDateForChip(fromDate)}`,
        onRemove: () => setFromDate(''),
      });
    } else if (toDate) {
      chips.push({
        id: 'to-date',
        label: `To: ${formatDateForChip(toDate)}`,
        onRemove: () => setToDate(''),
      });
    }

    // Task Type
    if (selectedTaskType) {
      chips.push({
        id: 'task-type',
        label: selectedTaskType.label || selectedTaskType.value,
        onRemove: () => setSelectedTaskType(null),
      });
    }

    // Category
    if (selectedCategory) {
      chips.push({
        id: 'category',
        label: selectedCategory.label || selectedCategory.value,
        onRemove: () => setSelectedCategory(null),
      });
    }

    // Client
    if (selectedClient) {
      chips.push({
        id: 'client',
        label: selectedClient.label || selectedClient.value,
        onRemove: () => setSelectedClient(null),
      });
    }

    // Project
    if (selectedProject) {
      chips.push({
        id: 'project',
        label: selectedProject.label || selectedProject.value,
        onRemove: () => setSelectedProject(null),
      });
    }

    // Priority
    if (selectedPriority) {
      chips.push({
        id: 'priority',
        label: selectedPriority.label || selectedPriority.value,
        onRemove: () => setSelectedPriority(null),
      });
    }

    // Status
    if (selectedStatus) {
      chips.push({
        id: 'status',
        label: selectedStatus.label || selectedStatus.value,
        onRemove: () => setSelectedStatus(null),
      });
    }

    // Assigned By
    if (selectedAssignedBy) {
      chips.push({
        id: 'assigned-by',
        label: `By: ${selectedAssignedBy.label || selectedAssignedBy.value}`,
        onRemove: () => setSelectedAssignedBy(null),
      });
    }

    // Assigned To
    if (selectedAssignedTo) {
      chips.push({
        id: 'assigned-to',
        label: `To: ${selectedAssignedTo.label || selectedAssignedTo.value}`,
        onRemove: () => setSelectedAssignedTo(null),
      });
    }

    return chips;
  }, [
    fromDate,
    toDate,
    selectedCategory,
    selectedClient,
    selectedProject,
    selectedTaskType,
    selectedPriority,
    selectedStatus,
    selectedAssignedBy,
    selectedAssignedTo,
  ]);

  // Tab counts now come straight from the API's `data.tabs`.
  const counts = useMemo(
    () => ({
      all: tabCounts.all || 0,
      waiting: tabCounts.waiting_review || 0,
      approved: tabCounts.approved || 0,
    }),
    [tabCounts],
  );

  // Every other filter (tab, dates, category, client, project, priority,
  // status, task type, assigned by/to) is already applied server-side.
  // Only free-text search is filtered client-side, against the current page.
  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return tasks;
    const q = searchQuery.toLowerCase();
    return tasks.filter((t) => {
      return (
        t.title.toLowerCase().includes(q) ||
        t.completedBy.toLowerCase().includes(q) ||
        t.assignedBy.toLowerCase().includes(q) ||
        (t.department || '').toLowerCase().includes(q)
      );
    });
  }, [tasks, searchQuery]);

  // Expand / Collapse card toggle
  function toggleExpandCard(id) {
    setExpandedCardIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  // Take Action button click — navigates to the task detail view for this
  // task_id. TaskDetail only needs task_id in location.state.task to hydrate
  // the rest itself (same pattern used when drilling into a subtask), so a
  // minimal skeleton object is enough here.
  // NOTE: adjust the route path below ("/task-detail") if your router uses
  // a different path for the task detail screen.
  function handleTakeAction(task) {
    navigate('/task-detail', {
      state: {
        task: {
          task_id: task.taskId,
          task_title: task.title,
        },
      },
    });
  }

  return (
    <div className="verification-shell">
      {/* ----------------- STICKY HEADER AREA ----------------- */}
      <div className="verification-sticky-header">
        {/* Header Bar */}
        <header className="verification-header">
          <button
            className="verification-back-btn"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="verification-header-title">Task Verification</h1>
          <div style={{ width: 36 }} /> {/* Spacer to center title */}
        </header>

        {/* Search & Filter Row */}
        <div className="verification-search-container">
          <div className="verification-search-box">
            <Search size={18} color="#7C788D" />
            <input
              type="text"
              className="verification-search-input"
              placeholder="Search task..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                <X size={16} color="#7C788D" />
              </button>
            )}
          </div>
          <button
            className="verification-filter-btn"
            onClick={() => setShowFilterModal(true)}
            aria-label="Filter tasks"
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Active Filter Tags / Chips Row */}
        {activeChips.length > 0 && (
          <div className="verification-chips-bar">
            {activeChips.map((chip) => (
              <div className="verification-chip" key={chip.id}>
                <span>{chip.label}</span>
                <button
                  className="verification-chip-remove"
                  onClick={chip.onRemove}
                  aria-label={`Remove filter ${chip.label}`}
                >
                  <X size={13} color="#E14E5F" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Filter Tabs / Pills */}
        <div className="verification-tabs-bar">
          <button
            className={`verification-tab-pill ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All({counts.all})
          </button>
          <button
            className={`verification-tab-pill ${activeTab === 'waiting' ? 'active' : ''}`}
            onClick={() => setActiveTab('waiting')}
          >
            Waiting Review({counts.waiting})
          </button>
          <button
            className={`verification-tab-pill ${activeTab === 'approved' ? 'active' : ''}`}
            onClick={() => setActiveTab('approved')}
          >
            Approved({counts.approved})
          </button>
        </div>
      </div>


{/* ----------------- SCROLLABLE TASK VERIFICATION LIST ----------------- */}
<div className="verification-list">
  {loadingTasks && tasks.length === 0 ? (
    <div className="verification-empty">
      <Loader2 size={28} className="spin" />
      <p>Loading verification tasks…</p>
    </div>
  ) : filteredTasks.length === 0 ? (
    <div className="verification-empty">
      <AlertCircle size={32} color="#9C98B0" />
      <p>
        No verification tasks found matching your filter.
      </p>
    </div>
  ) : (
    <>
      {filteredTasks.map((task) => {
        const isExpanded =
          expandedCardIds.has(task.id);

        const statusValue = (
          task.status || ""
        )
          .toString()
          .toLowerCase();

        const isPending =
          statusValue === "pending";

        const isApproved =
          statusValue === "approved";

        const isRejected =
          statusValue === "rejected";

        const isAssigned =
          statusValue === "assigned";

        const isSubmitted =
          statusValue === "submitted" ||
          statusValue === "submitted for review";

        const accentClass = isPending
          ? "accent-pending"
          : isApproved
            ? "accent-approved"
            : isRejected
              ? "accent-rejected"
              : isAssigned
                ? "accent-assigned"
                : isSubmitted
                  ? "accent-submitted"
                  : "accent-pending";

        const badgeClass = isPending
          ? "badge-pending"
          : isApproved
            ? "badge-approved"
            : isRejected
              ? "badge-rejected"
              : isAssigned
                ? "badge-assigned"
                : isSubmitted
                  ? "badge-submitted"
                  : "badge-pending";

        return (
          <div
            className="verification-card"
            key={task.id}
          >
            {/* Left Colored Vertical Accent */}
            <div
              className={`verification-card-accent ${accentClass}`}
            />

            {/* Card Header */}
            <div className="verification-card-header">
              <h2 className="verification-card-title">
                {task.title}
              </h2>

              <span
                className={`verification-status-badge ${badgeClass}`}
              >
                •{" "}
                {task.status === "pending"
                  ? "PENDING"
                  : task.status.toUpperCase()}
              </span>
            </div>

            {/* Card Details Grid */}
            <div className="verification-details-grid">
              <div className="verification-detail-item">
                <span className="verification-detail-label">
                  Completed By
                </span>

                <span className="verification-detail-value">
                  <User
                    size={14}
                    color="#7C788D"
                  />
                  {task.completedBy}
                </span>
              </div>

              <div className="verification-detail-item">
                <span className="verification-detail-label">
                  Assigned By
                </span>

                <span className="verification-detail-value">
                  <User
                    size={14}
                    color="#7C788D"
                  />
                  {task.assignedBy}
                </span>
              </div>

              {/* Expanded Additional Details */}
              {isExpanded && (
                <>
                  <div className="verification-detail-item">
                    <span className="verification-detail-label">
                      Completed At
                    </span>

                    <span className="verification-detail-value">
                      <Clock
                        size={14}
                        color="#7C788D"
                      />
                      {task.completedAt}
                    </span>
                  </div>

                  <div className="verification-detail-item">
                    <span className="verification-detail-label">
                      Due Date
                    </span>

                    <span className="verification-detail-value">
                      <Calendar
                        size={14}
                        color="#7C788D"
                      />
                      {task.dueDate}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Proof Attachments */}
            {isExpanded && (
              <div
                className="verification-proof-box"
                onClick={() => {
                  if (
                    task.proofMedia.length === 0
                  ) {
                    return;
                  }

                  const firstPhoto =
                    task.proofMedia.find(
                      (m) => m.type === "photo"
                    );

                  if (firstPhoto) {
                    setPreviewUrl(
                      firstPhoto.url
                    );
                  } else {
                    window.open(
                      task.proofMedia[0].url,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
                style={{
                  cursor:
                    task.proofMedia.length > 0
                      ? "pointer"
                      : "default",
                }}
                title={
                  task.proofMedia.length > 0
                    ? "View proof"
                    : undefined
                }
              >
                <div className="verification-proof-left">
                  <ImageIcon
                    size={18}
                    color="#25164E"
                  />

                  <span>
                    Proof Attachments
                  </span>
                </div>

                <div className="verification-proof-right">
                  <span className="proof-tag-pill">
                    {task.photosCount} Photos
                  </span>

                  {task.videoCount > 0 && (
                    <span className="proof-tag-pill">
                      {task.videoCount} Video
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Expand / Collapse */}
            <button
              className="verification-toggle-btn"
              onClick={() =>
                toggleExpandCard(task.id)
              }
            >
              <span>
                {isExpanded
                  ? "Show Less"
                  : "Show More"}
              </span>

              {isExpanded ? (
                <ChevronUp size={15} />
              ) : (
                <ChevronDown size={15} />
              )}
            </button>

            {/* Action */}
            <div className="verification-action-btn-wrap">
              <button
                className="verification-action-btn"
                onClick={() =>
                  handleTakeAction(task)
                }
              >
                Take Action
              </button>
            </div>
          </div>
        );
      })}

      {/* Load More */}
      {page < totalPages && (
        <button
          className="btn btn-outline"
          disabled={loadingTasks}
          onClick={() =>
            fetchVerificationList(
              page + 1,
              { append: true }
            )
          }
          style={{
            width: "100%",
            marginTop: 8,
          }}
        >
          {loadingTasks
            ? "Loading…"
            : "Load More"}
        </button>
      )}
    </>
  )}
</div>



      {/* ----------------- SIDEBAR FILTER DRAWER (SAME AS TASKS PAGE) ----------------- */}
      <div
        className={`filter-overlay ${showFilterModal ? 'show' : ''}`}
        onClick={() => setShowFilterModal(false)}
      />

      <div className={`filter-sidebar ${showFilterModal ? 'show' : ''}`}>
        <div className="filter-header">
          <h3>Filters</h3>
          <button className="filter-close" onClick={() => setShowFilterModal(false)}>✕</button>
        </div>

        <div className="filter-content">
          <div className="filter-group">
            <label>From Date</label>
            <input
              type="date"
              className="field-input"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>To Date</label>
            <input
              type="date"
              className="field-input"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Category</label>
            <Select
              styles={selectStyles}
              options={categoryOptions}
              value={selectedCategory}
              onChange={setSelectedCategory}
              isLoading={loadingCategories}
              isClearable
              placeholder="All Categories"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div className="filter-group">
            <label>Client</label>
            <Select
              styles={selectStyles}
              options={clientOptions}
              value={selectedClient}
              onChange={setSelectedClient}
              isLoading={loadingClients}
              isDisabled={!selectedCategory}
              isClearable
              placeholder={selectedCategory ? 'All Clients' : 'Select Category First'}
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div className="filter-group">
            <label>Project</label>
            <Select
              styles={selectStyles}
              options={projectOptions}
              value={selectedProject}
              onChange={setSelectedProject}
              isLoading={loadingProjects}
              isDisabled={!selectedCategory}
              isClearable
              placeholder={selectedCategory ? 'All Projects' : 'Select Category First'}
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div className="filter-group">
            <label>Priority</label>
            <Select
              styles={selectStyles}
              options={priorityOptions}
              value={selectedPriority}
              onChange={setSelectedPriority}
              isLoading={loadingPriorities}
              isClearable
              placeholder="All Priorities"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div className="filter-group">
            <label>Status</label>
            <Select
              styles={selectStyles}
              options={statusOptions}
              value={selectedStatus}
              onChange={setSelectedStatus}
              isLoading={loadingStatuses}
              isClearable
              placeholder="All Status"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div className="filter-group">
            <label>Task Type</label>
            <Select
              styles={selectStyles}
              options={taskTypeOptions}
              value={selectedTaskType}
              onChange={setSelectedTaskType}
              isLoading={loadingTaskTypes}
              isClearable
              placeholder="All Types"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div className="filter-group">
            <label>Assigned By</label>
            <Select
              styles={selectStyles}
              options={assignedByOptions}
              value={selectedAssignedBy}
              onChange={setSelectedAssignedBy}
              isLoading={loadingAssignedBy}
              isClearable
              placeholder="Select Assigned By"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div className="filter-group">
            <label>Assigned To</label>
            <Select
              styles={selectStyles}
              options={assignedToOptions}
              value={selectedAssignedTo}
              onChange={setSelectedAssignedTo}
              isLoading={loadingAssignedTo}
              isClearable
              placeholder="Select Assigned To"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>
        </div>

        <div className="filter-footer">
          <button className="btn btn-outline" onClick={handleResetFilters}>
            Reset
          </button>

          <button
            className="btn btn-primary"
            style={{ background: 'linear-gradient(135deg,#130046,#2F00AC)' }}
            onClick={() => setShowFilterModal(false)}
          >
            Apply
          </button>
        </div>
      </div>

      {previewUrl && (
        <ImagePreviewModal src={previewUrl} alt="Proof attachment" onClose={() => setPreviewUrl(null)} />
      )}
    </div>
  );
}