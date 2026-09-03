
// import { useState, useEffect, useMemo } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Search, SlidersHorizontal } from 'lucide-react';
// import Select from 'react-select';

// import TopBar from './TopBar';
// import { TaskCard } from './Dashboard';
// import api from '../data/api';

// const LOCAL_STORAGE_KEY = 'workflow_task_list_applied_filters';

// const defaultFilterState = {
//   fromDate: '',
//   toDate: '',
//   category: null,
//   client: null,
//   project: null,
//   priority: null,
//   status: null,
//   taskType: null,
//   assignedBy: null,
//   assignedTo: null,
// };

// const USER_OPTIONS = [
//   { value: 'Shailesh Narayan Phadke', label: 'Shailesh Narayan Phadke' },
//   { value: 'Rajesh Kumar', label: 'Rajesh Kumar' },
//   { value: 'John Doe', label: 'John Doe' },
//   { value: 'Jack', label: 'Jack' },
//   { value: 'Admin', label: 'Admin' },
// ];

// // Load filters permanently from localStorage on initial render
// function loadSavedFilters() {
//   try {
//     const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
//     if (saved) return JSON.parse(saved);
//   } catch (e) {
//     console.error('Failed to load saved filters from storage', e);
//   }
//   return defaultFilterState;
// }

// // Helper to save filters into localStorage
// function persistFilters(filters) {
//   try {
//     localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filters));
//   } catch (e) {
//     console.error('Failed to save filters to storage', e);
//   }
// }

// // react-select inline styling matching design system
// const selectStyles = {
//   control: (base, state) => ({
//     ...base,
//     minHeight: 44,
//     borderRadius: 12,
//     borderColor: state.isFocused ? '#2F00AC' : '#E5E7EB',
//     boxShadow: 'none',
//     '&:hover': { borderColor: '#2F00AC' },
//   }),
//   placeholder: (base) => ({ ...base, color: '#9CA3AF', fontSize: 14 }),
//   singleValue: (base) => ({ ...base, color: '#1F2937', fontSize: 14 }),
//   menuPortal: (base) => ({ ...base, zIndex: 9999 }),
//   option: (base, state) => ({
//     ...base,
//     fontSize: 14,
//     backgroundColor: state.isSelected
//       ? '#2F00AC'
//       : state.isFocused
//       ? '#F2EEFE'
//       : 'transparent',
//     color: state.isSelected ? '#FFFFFF' : '#1F2937',
//   }),
// };

// export default function TaskList() {
//   const navigate = useNavigate();
//   const [tab, setTab] = useState('all');
//   const [search, setSearch] = useState('');
//   const [showFilter, setShowFilter] = useState(false);

//   const [taskList, setTaskList] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // --- Applied Filters State (Restored from localStorage) ---
//   const [appliedFilters, setAppliedFilters] = useState(loadSavedFilters);

//   // --- Filter Modal Form Inputs ---
//   const [fromDate, setFromDate] = useState(appliedFilters.fromDate || '');
//   const [toDate, setToDate] = useState(appliedFilters.toDate || '');
//   const [selectedCategory, setSelectedCategory] = useState(appliedFilters.category);
//   const [selectedClient, setSelectedClient] = useState(appliedFilters.client);
//   const [selectedProject, setSelectedProject] = useState(appliedFilters.project);
//   const [selectedPriority, setSelectedPriority] = useState(appliedFilters.priority);
//   const [selectedStatus, setSelectedStatus] = useState(appliedFilters.status);
//   const [selectedTaskType, setSelectedTaskType] = useState(appliedFilters.taskType);
//   const [selectedAssignedBy, setSelectedAssignedBy] = useState(appliedFilters.assignedBy);
//   const [selectedAssignedTo, setSelectedAssignedTo] = useState(appliedFilters.assignedTo);

//   // --- Dropdown Options ---
//   const [categoryOptions, setCategoryOptions] = useState([]);
//   const [clientOptions, setClientOptions] = useState([]);
//   const [projectOptions, setProjectOptions] = useState([]);
//   const [priorityOptions, setPriorityOptions] = useState([]);
//   const [taskTypeOptions, setTaskTypeOptions] = useState([]);

//   const [statusOptions, setStatusOptions] = useState([]);
//   const [loadingStatuses, setLoadingStatuses] = useState(false);

//   // --- Loading Flags ---
//   const [loadingCategories, setLoadingCategories] = useState(false);
//   const [loadingClients, setLoadingClients] = useState(false);
//   const [loadingProjects, setLoadingProjects] = useState(false);
//   const [loadingPriorities, setLoadingPriorities] = useState(false);
//   const [loadingTaskTypes, setLoadingTaskTypes] = useState(false);

//   // Fetch Tasks API Helper
//   function fetchTasks(filters = {}) {
//     setLoading(true);
//     const payload = {
//       operation: 'list',
//       start_date: filters.fromDate || undefined,
//       target_date: filters.toDate || undefined,
//       priority: filters.priority?.value || undefined,
//       category_cd: filters.category?.value || undefined,
//       client_cd: filters.client?.value || undefined,
//       project_cd: filters.project?.value || undefined,
//       status: filters.status?.value || undefined,
//       task_type: filters.taskType?.value || undefined,
//     };

//     api.post('task-details', payload)
//       .then(({ data: body }) => {
//         setTaskList(body?.data ?? []);
//       })
//       .catch((err) => console.error('Failed to fetch tasks', err))
//       .finally(() => setLoading(false));
//   }

//   // Initial Load on mount using saved filters
//   useEffect(() => {
//     fetchTasks(appliedFilters);

//     setLoadingCategories(true);
//     api.post('get-client-cat-dd', { operation: 'ClientCategory' })
//       .then(({ data: body }) => {
//         if (body?.status) {
//           setCategoryOptions(
//             (body.data ?? []).map((c) => ({ value: c.ClientCategory, label: c.ClientCategory }))
//           );
//         }
//       })
//       .catch((err) => console.error('Failed to load categories', err))
//       .finally(() => setLoadingCategories(false));

//     setLoadingPriorities(true);
//     api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Priority' })
//       .then(({ data: body }) => {
//         if (body?.data) {
//           setPriorityOptions(
//             (body.data ?? []).map((p) => ({ value: p.DID, label: p.Dvalue }))
//           );
//         }
//       })
//       .catch((err) => console.error('Failed to load priorities', err))
//       .finally(() => setLoadingPriorities(false));

//     setLoadingStatuses(true);
//     api.post("get-dropdown-data")
//       .then(({ data: body }) => {
//         if (body?.status) {
//           setStatusOptions(
//             (body?.data?.status || []).map((item) => ({
//               value: item.status_id,
//               label: item.statusname,
//             }))
//           );
//         }
//       })
//       .catch((err) => console.error("Failed to load statuses", err))
//       .finally(() => setLoadingStatuses(false));

//     setLoadingTaskTypes(true);
//     api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Task' })
//       .then(({ data: body }) => {
//         if (body?.data) {
//           setTaskTypeOptions(
//             (body.data ?? []).map((t) => ({ value: t.OfficeTask_Cd, label: t.Task_Name }))
//           );
//         }
//       })
//       .catch((err) => console.error('Failed to load task types', err))
//       .finally(() => setLoadingTaskTypes(false));
//   }, []);

//   // Cascading dropdown: Clients and Projects when Category changes
//   useEffect(() => {
//     if (!selectedCategory) {
//       setClientOptions([]);
//       setProjectOptions([]);
//       return;
//     }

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
//       .catch((err) => console.error('Failed to load clients', err))
//       .finally(() => setLoadingClients(false));

//     api.post('get-client-cat-dd', { operation: 'Project', ClientCat: selectedCategory.value })
//       .then(({ data: body }) => {
//         if (body?.status) {
//           setProjectOptions(
//             (body.data ?? []).map((p) => ({ value: p.Project_Cd, label: p.ProjectName }))
//           );
//         }
//       })
//       .catch((err) => console.error('Failed to load projects', err))
//       .finally(() => setLoadingProjects(false));
//   }, [selectedCategory]);

//   // Sync Modal Inputs when opening Filter Modal
//   function handleOpenFilterModal() {
//     setFromDate(appliedFilters.fromDate || '');
//     setToDate(appliedFilters.toDate || '');
//     setSelectedCategory(appliedFilters.category);
//     setSelectedClient(appliedFilters.client);
//     setSelectedProject(appliedFilters.project);
//     setSelectedPriority(appliedFilters.priority);
//     setSelectedStatus(appliedFilters.status);
//     setSelectedTaskType(appliedFilters.taskType);
//     setSelectedAssignedBy(appliedFilters.assignedBy);
//     setSelectedAssignedTo(appliedFilters.assignedTo);
//     setShowFilter(true);
//   }

//   // Apply filters from modal & persist to localStorage
//   function handleApplyFilters() {
//     const nextFilters = {
//       fromDate,
//       toDate,
//       category: selectedCategory,
//       client: selectedClient,
//       project: selectedProject,
//       priority: selectedPriority,
//       status: selectedStatus,
//       taskType: selectedTaskType,
//       assignedBy: selectedAssignedBy,
//       assignedTo: selectedAssignedTo,
//     };
//     setAppliedFilters(nextFilters);
//     persistFilters(nextFilters);
//     setShowFilter(false);
//     fetchTasks(nextFilters);
//   }

//   // Reset all filters & clear from localStorage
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
//     setAppliedFilters(defaultFilterState);
//     persistFilters(defaultFilterState);
//     setShowFilter(false);
//     fetchTasks(defaultFilterState);
//   }

//   // Remove individual filter chip directly from top bar & update localStorage
//   function handleRemoveChip(key) {
//     let nextFilters = { ...appliedFilters };

//     if (key === 'dateRange') {
//       nextFilters.fromDate = '';
//       nextFilters.toDate = '';
//       setFromDate('');
//       setToDate('');
//     } else if (key === 'category') {
//       nextFilters.category = null;
//       nextFilters.client = null;
//       nextFilters.project = null;
//       setSelectedCategory(null);
//       setSelectedClient(null);
//       setSelectedProject(null);
//     } else {
//       nextFilters[key] = null;
//       if (key === 'client') setSelectedClient(null);
//       if (key === 'project') setSelectedProject(null);
//       if (key === 'priority') setSelectedPriority(null);
//       if (key === 'status') setSelectedStatus(null);
//       if (key === 'taskType') setSelectedTaskType(null);
//       if (key === 'assignedBy') setSelectedAssignedBy(null);
//       if (key === 'assignedTo') setSelectedAssignedTo(null);
//     }

//     setAppliedFilters(nextFilters);
//     persistFilters(nextFilters);
//     fetchTasks(nextFilters);
//   }

//   // Active filter chips list
//   const activeChips = useMemo(() => {
//     const chips = [];

//     if (appliedFilters.fromDate || appliedFilters.toDate) {
//       const from = appliedFilters.fromDate ? appliedFilters.fromDate : '...';
//       const to = appliedFilters.toDate ? appliedFilters.toDate : '...';
//       chips.push({ key: 'dateRange', label: `${from} - ${to}` });
//     }

//     if (appliedFilters.category) {
//       chips.push({ key: 'category', label: appliedFilters.category.label });
//     }
//     if (appliedFilters.client) {
//       chips.push({ key: 'client', label: appliedFilters.client.label });
//     }
//     if (appliedFilters.project) {
//       chips.push({ key: 'project', label: appliedFilters.project.label });
//     }
//     if (appliedFilters.priority) {
//       chips.push({ key: 'priority', label: appliedFilters.priority.label });
//     }
//     if (appliedFilters.status) {
//       chips.push({ key: 'status', label: appliedFilters.status.label });
//     }
//     if (appliedFilters.taskType) {
//       chips.push({ key: 'taskType', label: appliedFilters.taskType.label });
//     }
//     if (appliedFilters.assignedBy) {
//       chips.push({ key: 'assignedBy', label: `By: ${appliedFilters.assignedBy.label}` });
//     }
//     if (appliedFilters.assignedTo) {
//       chips.push({ key: 'assignedTo', label: `To: ${appliedFilters.assignedTo.label}` });
//     }

//     return chips;
//   }, [appliedFilters]);

//   // Dynamic tab counts calculation
//   const counts = useMemo(() => {
//     let all = taskList.length;
//     let completed = 0;
//     let pending = 0;
//     let ongoing = 0;

//     taskList.forEach((t) => {
//       const s = (t.status_name || t.status || '').toString().toLowerCase();
//       if (s.includes('completed') || s === '13') completed++;
//       else if (s.includes('pending') || s === '11') pending++;
//       else if (s.includes('ongoing') || s === '12') ongoing++;
//     });

//     return { all, completed, pending, ongoing };
//   }, [taskList]);

//   // Filter tasks by active tab and search
//   const filtered = taskList.filter((task) => {
//     const statusName = (task.status_name || task.status || '').toLowerCase();
//     let matchesTab = true;

//     if (tab === 'completed') matchesTab = statusName.includes('completed') || task.status === '13';
//     else if (tab === 'pending') matchesTab = statusName.includes('pending') || task.status === '11';
//     else if (tab === 'ongoing') matchesTab = statusName.includes('ongoing') || task.status === '12';

//     const title = (task.task_title || task.title || '').toLowerCase();
//     const assignedBy = (task.assigned_by_name || task.createdBy || '').toLowerCase();
//     const q = search.toLowerCase();

//     const matchesSearch = !q || title.includes(q) || assignedBy.includes(q);
//     return matchesTab && matchesSearch;
//   });

//   function handleViewTask(task) {
//     navigate('/task-details', { state: { task } });
//   }

//   const tabsList = [
//     { id: 'all', label: `All(${counts.all})` },
//     { id: 'completed', label: `Completed(${counts.completed})` },
//     { id: 'pending', label: `Pending(${counts.pending})` },
//     { id: 'ongoing', label: `Ongoing(${counts.ongoing})` },
//   ];

//   return (
//     <div
//       style={{
//         display: 'flex',
//         flexDirection: 'column',
//         height: '100vh',
//         backgroundColor: '#FAF9FF',
//         boxSizing: 'border-box',
//         fontFamily: 'system-ui, -apple-system, sans-serif',
//         overflow: 'hidden',
//       }}
//     >
//       {/* FIXED HEADER SECTION (Non-scrolling) */}
//       <div style={{ flexShrink: 0 }}>
//         <TopBar title="Task List" onBack={() => navigate(-1)} />

//         {/* Search + Filter Button Toolbar */}
//         <div
//           style={{
//             display: 'flex',
//             gap: '12px',
//             padding: '16px 20px',
//             alignItems: 'center',
//           }}
//         >
//           <div
//             style={{
//               flex: 1,
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px',
//               backgroundColor: '#FFFFFF',
//               border: '1px solid #E5E7EB',
//               borderRadius: '12px',
//               padding: '10px 14px',
//               boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
//             }}
//           >
//             <Search size={18} color="#9CA3AF" style={{ flexShrink: 0 }} />
//             <input
//               type="text"
//               placeholder="Search task..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               style={{
//                 border: 'none',
//                 outline: 'none',
//                 width: '100%',
//                 backgroundColor: 'transparent',
//                 fontSize: '14px',
//                 color: '#1F2937',
//               }}
//             />
//           </div>

//           <button
//             onClick={handleOpenFilterModal}
//             style={{
//               width: '44px',
//               height: '44px',
//               borderRadius: '12px',
//               display: 'inline-flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               background: 'linear-gradient(135deg, #130046 0%, #2F00AC 100%)',
//               color: '#FFFFFF',
//               border: 'none',
//               cursor: 'pointer',
//               boxShadow: '0 4px 12px rgba(47, 0, 172, 0.25)',
//               flexShrink: 0,
//             }}
//           >
//             <SlidersHorizontal size={18} />
//           </button>
//         </div>

//         {/* Active Applied Filter Chips Row */}
//         {activeChips.length > 0 && (
//           <div
//             style={{
//               display: 'flex',
//               gap: '8px',
//               padding: '0 20px 10px',
//               overflowX: 'auto',
//               alignItems: 'center',
//             }}
//           >
//             {activeChips.map((chip) => (
//               <div
//                 key={chip.key}
//                 style={{
//                   display: 'inline-flex',
//                   alignItems: 'center',
//                   gap: '6px',
//                   backgroundColor: '#EFF6FF',
//                   border: '1px solid #BFDBFE',
//                   borderRadius: '20px',
//                   padding: '5px 12px',
//                   fontSize: '13px',
//                   fontWeight: '600',
//                   color: '#1D4ED8',
//                   whiteSpace: 'nowrap',
//                   flexShrink: 0,
//                 }}
//               >
//                 <span>{chip.label}</span>
//                 <button
//                   type="button"
//                   onClick={() => handleRemoveChip(chip.key)}
//                   style={{
//                     background: 'none',
//                     border: 'none',
//                     color: '#EF4444',
//                     fontSize: '14px',
//                     fontWeight: '700',
//                     cursor: 'pointer',
//                     padding: 0,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     lineHeight: 1,
//                     marginLeft: '2px',
//                   }}
//                 >
//                   ✕
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Filter Tabs with Dynamic Counts */}
//         <div
//           style={{
//             display: 'flex',
//             gap: '10px',
//             padding: '0 20px 12px',
//             overflowX: 'auto',
//           }}
//         >
//           {tabsList.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => setTab(item.id)}
//               style={{
//                 flexShrink: 0,
//                 padding: '8px 16px',
//                 borderRadius: '20px',
//                 backgroundColor: tab === item.id ? 'transparent' : '#EFEFEF',
//                 backgroundImage: tab === item.id ? 'linear-gradient(135deg, #130046 0%, #2F00AC 100%)' : 'none',
//                 border: tab === item.id ? 'none' : '1px solid #E5E7EB',
//                 color: tab === item.id ? '#FFFFFF' : '#4B5563',
//                 fontWeight: '700',
//                 fontSize: '13px',
//                 cursor: 'pointer',
//               }}
//             >
//               {item.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* SCROLLABLE TASK CARDS CONTAINER ONLY */}
//       <div
//         style={{
//           flex: 1,
//           overflowY: 'auto',
//           padding: '0 20px 100px',
//           display: 'flex',
//           flexDirection: 'column',
//           gap: '16px',
//         }}
//       >
//         {loading ? (
//           <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6B7280' }}>
//             Loading tasks...
//           </div>
//         ) : filtered.length > 0 ? (
//           filtered.map((task) => (
//             <TaskCard
//               key={task.task_id || task.id}
//               task={task}
//               onView={handleViewTask}
//             />
//           ))
//         ) : (
//           <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6B7280', fontSize: '14px' }}>
//             No tasks found.
//           </div>
//         )}
//       </div>

//       {/* Filter Overlay */}
//       <div
//         onClick={() => setShowFilter(false)}
//         style={{
//           position: 'fixed',
//           inset: 0,
//           backgroundColor: 'rgba(15, 10, 30, 0.45)',
//           zIndex: 90,
//           display: showFilter ? 'block' : 'none',
//         }}
//       />

//       {/* Filter Sidebar Drawer */}
//       <div
//         style={{
//           position: 'fixed',
//           top: 0,
//           right: 0,
//           bottom: 0,
//           width: '100%',
//           maxWidth: '380px',
//           backgroundColor: '#FFFFFF',
//           boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.15)',
//           zIndex: 100,
//           display: 'flex',
//           flexDirection: 'column',
//           transform: showFilter ? 'translateX(0)' : 'translateX(100%)',
//           transition: 'transform 0.3s ease',
//         }}
//       >
//         {/* Header */}
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             padding: '16px 20px',
//             borderBottom: '1px solid #E5E7EB',
//           }}
//         >
//           <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#130046' }}>Filters</h3>
//           <button
//             onClick={() => setShowFilter(false)}
//             style={{
//               background: 'none',
//               border: 'none',
//               fontSize: '20px',
//               color: '#6B7280',
//               cursor: 'pointer',
//               padding: '4px',
//             }}
//           >
//             ✕
//           </button>
//         </div>

//         {/* Form Body */}
//         <div
//           style={{
//             flex: 1,
//             overflowY: 'auto',
//             padding: '16px 20px',
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '16px',
//           }}
//         >
//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>From Date</label>
//             <input
//               type="date"
//               value={fromDate}
//               onChange={(e) => setFromDate(e.target.value)}
//               style={{
//                 width: '100%',
//                 minHeight: '44px',
//                 borderRadius: '12px',
//                 border: '1px solid #E5E7EB',
//                 padding: '8px 12px',
//                 fontSize: '14px',
//                 color: '#1F2937',
//                 outline: 'none',
//                 boxSizing: 'border-box',
//               }}
//             />
//           </div>

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>To Date</label>
//             <input
//               type="date"
//               value={toDate}
//               onChange={(e) => setToDate(e.target.value)}
//               style={{
//                 width: '100%',
//                 minHeight: '44px',
//                 borderRadius: '12px',
//                 border: '1px solid #E5E7EB',
//                 padding: '8px 12px',
//                 fontSize: '14px',
//                 color: '#1F2937',
//                 outline: 'none',
//                 boxSizing: 'border-box',
//               }}
//             />
//           </div>

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Category</label>
//             <Select
//               styles={selectStyles}
//               options={categoryOptions}
//               value={selectedCategory}
//               onChange={(val) => {
//                 setSelectedCategory(val);
//                 setSelectedClient(null);
//                 setSelectedProject(null);
//               }}
//               isLoading={loadingCategories}
//               isClearable
//               placeholder="All Categories"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Client</label>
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

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Project</label>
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

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Priority</label>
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

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Status</label>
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

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Task Type</label>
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

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Assigned By</label>
//             <Select
//               styles={selectStyles}
//               options={USER_OPTIONS}
//               value={selectedAssignedBy}
//               onChange={setSelectedAssignedBy}
//               isClearable
//               placeholder="Select Assigned By"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>

//           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
//             <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Assigned To</label>
//             <Select
//               styles={selectStyles}
//               options={USER_OPTIONS}
//               value={selectedAssignedTo}
//               onChange={setSelectedAssignedTo}
//               isClearable
//               placeholder="Select Assigned To"
//               menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
//             />
//           </div>
//         </div>

//         {/* Footer Actions */}
//         <div
//           style={{
//             display: 'flex',
//             gap: '12px',
//             padding: '16px 20px',
//             borderTop: '1px solid #E5E7EB',
//             backgroundColor: '#FFFFFF',
//           }}
//         >
//           <button
//             onClick={handleResetFilters}
//             style={{
//               flex: 1,
//               padding: '12px 16px',
//               borderRadius: '12px',
//               border: '1px solid #130046',
//               backgroundColor: '#FFFFFF',
//               color: '#130046',
//               fontWeight: '700',
//               fontSize: '14px',
//               cursor: 'pointer',
//             }}
//           >
//             Reset
//           </button>

//           <button
//             onClick={handleApplyFilters}
//             style={{
//               flex: 1,
//               padding: '12px 16px',
//               borderRadius: '12px',
//               border: 'none',
//               background: 'linear-gradient(135deg, #130046 0%, #2F00AC 100%)',
//               color: '#FFFFFF',
//               fontWeight: '700',
//               fontSize: '14px',
//               cursor: 'pointer',
//               boxShadow: '0 4px 12px rgba(47, 0, 172, 0.25)',
//             }}
//           >
//             Apply
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


















import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import Select from 'react-select';

import TopBar from './TopBar';
import { TaskCard, DeleteTaskModal} from './Dashboard';
import api from '../data/api';

const LOCAL_STORAGE_KEY = 'workflow_task_list_applied_filters';

const defaultFilterState = {
  fromDate: '',
  toDate: '',
  category: null,
  client: null,
  project: null,
  priority: null,
  status: null,
  taskType: null,
  assignedBy: null,
  assignedTo: null,
  reviewer: null,
};

// Load filters permanently from localStorage on initial render
function loadSavedFilters() {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load saved filters from storage', e);
  }
  return defaultFilterState;
}

// Helper to save filters into localStorage
function persistFilters(filters) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filters));
  } catch (e) {
    console.error('Failed to save filters to storage', e);
  }
}

// react-select inline styling matching design system
const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 12,
    borderColor: state.isFocused ? '#2F00AC' : '#E5E7EB',
    boxShadow: 'none',
    '&:hover': { borderColor: '#2F00AC' },
  }),
  placeholder: (base) => ({ ...base, color: '#9CA3AF', fontSize: 14 }),
  singleValue: (base) => ({ ...base, color: '#1F2937', fontSize: 14 }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
  option: (base, state) => ({
    ...base,
    fontSize: 14,
    backgroundColor: state.isSelected
      ? '#2F00AC'
      : state.isFocused
      ? '#F2EEFE'
      : 'transparent',
    color: state.isSelected ? '#FFFFFF' : '#1F2937',
  }),
};

export default function TaskList() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const bodyOverflowRef = useRef(document.body.style.overflow);

  const [taskList, setTaskList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showFilter) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = bodyOverflowRef.current;
    }

    return () => {
      document.body.style.overflow = bodyOverflowRef.current;
    };
  }, [showFilter]);

  // --- Applied Filters State (Restored from localStorage) ---
  const [appliedFilters, setAppliedFilters] = useState(loadSavedFilters);

  // --- Filter Modal Form Inputs ---
  const [fromDate, setFromDate] = useState(appliedFilters.fromDate || '');
  const [toDate, setToDate] = useState(appliedFilters.toDate || '');
  const [selectedCategory, setSelectedCategory] = useState(appliedFilters.category);
  const [selectedClient, setSelectedClient] = useState(appliedFilters.client);
  const [selectedProject, setSelectedProject] = useState(appliedFilters.project);
  const [selectedPriority, setSelectedPriority] = useState(appliedFilters.priority);
  const [selectedStatus, setSelectedStatus] = useState(appliedFilters.status);
  const [selectedTaskType, setSelectedTaskType] = useState(appliedFilters.taskType);
  const [selectedAssignedBy, setSelectedAssignedBy] = useState(appliedFilters.assignedBy);
  const [selectedAssignedTo, setSelectedAssignedTo] = useState(appliedFilters.assignedTo);
  const [selectedReviewer, setSelectedReviewer] = useState(appliedFilters.reviewer);

  // --- Dropdown Options ---
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [clientOptions, setClientOptions] = useState([]);
  const [projectOptions, setProjectOptions] = useState([]);
  const [priorityOptions, setPriorityOptions] = useState([]);
  const [taskTypeOptions, setTaskTypeOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [assignedByOptions, setAssignedByOptions] = useState([]);
  const [assignedToOptions, setAssignedToOptions] = useState([]);
  const [reviewerOptions, setReviewerOptions] = useState([]);

  // --- Loading Flags ---
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingPriorities, setLoadingPriorities] = useState(false);
  const [loadingTaskTypes, setLoadingTaskTypes] = useState(false);
  const [loadingStatuses, setLoadingStatuses] = useState(false);
  const [loadingAssignedBy, setLoadingAssignedBy] = useState(false);
  const [loadingAssignedTo, setLoadingAssignedTo] = useState(false);
  const [loadingReviewer, setLoadingReviewer] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
  const executiveId = Number(userInfo.Employee_Cd);

  // Fetch Tasks API Helper
  function fetchTasks(filters = {}) {
  setLoading(true);
  const payload = {
    operation: 'list',
    start_date: filters.fromDate || undefined,
    target_date: filters.toDate || undefined,
    priority: filters.priority?.value || undefined,
    category_cd: filters.category?.value || undefined,
    client_cd: filters.client?.value || undefined,
    project_cd: filters.project?.value || undefined,
    status: filters.status?.value || undefined,
    task_type: filters.taskType?.value || undefined,
    assigned_by: filters.assignedBy?.value || undefined,
    assigned_to: filters.assignedTo?.value || undefined,
    reviewer: filters.reviewer?.value || undefined,
  };

  api.post('task-details', payload)
    .then(({ data: body }) => {
      const list = body?.data ?? [];
      setTaskList(list);

      // mark every fetched task as "watched" in one call
      const taskIds = list.map((t) => t.task_id).filter(Boolean);
      if (taskIds.length > 0) {
        api.post('task-watchers', {
          operation: 'watched',
          task_id: taskIds,          // sending as array of ids
          executive_id: executiveId,
        }).catch((err) => console.error('Failed to mark tasks watched', err));
      }
    })
    .catch((err) => console.error('Failed to fetch tasks', err))
    .finally(() => setLoading(false));
 }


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
          setTaskList((prev) => prev.filter((t) => (t.task_id || t.id) !== taskId));
          setTaskToDelete(null);
        })
        .catch((err) => console.error('Failed to delete task', err))
        .finally(() => setDeleting(false));
    }

  // Initial Load on mount using saved filters
  useEffect(() => {
    fetchTasks(appliedFilters);

    // Fetch Categories
    setLoadingCategories(true);
    api.post('get-client-cat-dd', { operation: 'ClientCategory' })
      .then(({ data: body }) => {
        if (body?.status) {
          setCategoryOptions(
            (body.data ?? []).map((c) => ({ value: c.ClientCategory, label: c.ClientCategory }))
          );
        }
      })
      .catch((err) => console.error('Failed to load categories', err))
      .finally(() => setLoadingCategories(false));

    // Fetch Priorities
    setLoadingPriorities(true);
    api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Priority' })
      .then(({ data: body }) => {
        if (body?.data) {
          setPriorityOptions(
            (body.data ?? []).map((p) => ({ value: p.DID, label: p.Dvalue }))
          );
        }
      })
      .catch((err) => console.error('Failed to load priorities', err))
      .finally(() => setLoadingPriorities(false));

    // Fetch Statuses
    setLoadingStatuses(true);
    api.post("get-dropdown-data")
      .then(({ data: body }) => {
        if (body?.status) {
          setStatusOptions(
            (body?.data?.status || []).map((item) => ({
              value: item.status_id,
              label: item.statusname,
            }))
          );
        }
      })
      .catch((err) => console.error("Failed to load statuses", err))
      .finally(() => setLoadingStatuses(false));

    // Fetch Task Types
    setLoadingTaskTypes(true);
    api.post('get-ticket-dropdown', { appName: 'WorkFlow', type: 'Task' })
      .then(({ data: body }) => {
        if (body?.data) {
          setTaskTypeOptions(
            (body.data ?? []).map((t) => ({ value: t.OfficeTask_Cd, label: t.Task_Name }))
          );
        }
      })
      .catch((err) => console.error('Failed to load task types', err))
      .finally(() => setLoadingTaskTypes(false));

    // Fetch Assigned By List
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

    // Fetch Assigned To List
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

    // Fetch Reviewer List
    setLoadingReviewer(true);
    api.post('get-reviewer-list')
      .then(({ data: body }) => {
        if (body?.data) {
          setReviewerOptions(
            (body.data ?? []).map((item) => ({
              value: item.executive_id,
              label: item.EmployeeName,
            }))
          );
        }
      })
      .catch((err) => console.error('Failed to load reviewer list', err))
      .finally(() => setLoadingReviewer(false));
  }, []);

  // Cascading dropdown: Clients and Projects when Category changes
  useEffect(() => {
    if (!selectedCategory) {
      setClientOptions([]);
      setProjectOptions([]);
      return;
    }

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
      .catch((err) => console.error('Failed to load clients', err))
      .finally(() => setLoadingClients(false));

    api.post('get-client-cat-dd', { operation: 'Project', ClientCat: selectedCategory.value })
      .then(({ data: body }) => {
        if (body?.status) {
          setProjectOptions(
            (body.data ?? []).map((p) => ({ value: p.Project_Cd, label: p.ProjectName }))
          );
        }
      })
      .catch((err) => console.error('Failed to load projects', err))
      .finally(() => setLoadingProjects(false));
  }, [selectedCategory]);

  // Sync Modal Inputs when opening Filter Modal
  function handleOpenFilterModal() {
    setFromDate(appliedFilters.fromDate || '');
    setToDate(appliedFilters.toDate || '');
    setSelectedCategory(appliedFilters.category);
    setSelectedClient(appliedFilters.client);
    setSelectedProject(appliedFilters.project);
    setSelectedPriority(appliedFilters.priority);
    setSelectedStatus(appliedFilters.status);
    setSelectedTaskType(appliedFilters.taskType);
    setSelectedAssignedBy(appliedFilters.assignedBy);
    setSelectedAssignedTo(appliedFilters.assignedTo);
    setSelectedReviewer(appliedFilters.reviewer);
    setShowFilter(true);
  }

  // Apply filters from modal & persist to localStorage
  function handleApplyFilters() {
    const nextFilters = {
      fromDate,
      toDate,
      category: selectedCategory,
      client: selectedClient,
      project: selectedProject,
      priority: selectedPriority,
      status: selectedStatus,
      taskType: selectedTaskType,
      assignedBy: selectedAssignedBy,
      assignedTo: selectedAssignedTo,
      reviewer: selectedReviewer,
    };
    setAppliedFilters(nextFilters);
    persistFilters(nextFilters);
    setShowFilter(false);
    fetchTasks(nextFilters);
  }

  // Reset all filters & clear from localStorage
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
    setSelectedReviewer(null);
    setAppliedFilters(defaultFilterState);
    persistFilters(defaultFilterState);
    setShowFilter(false);
    fetchTasks(defaultFilterState);
  }

  // Remove individual filter chip directly from top bar & update localStorage
  function handleRemoveChip(key) {
    let nextFilters = { ...appliedFilters };

    if (key === 'dateRange') {
      nextFilters.fromDate = '';
      nextFilters.toDate = '';
      setFromDate('');
      setToDate('');
    } else if (key === 'category') {
      nextFilters.category = null;
      nextFilters.client = null;
      nextFilters.project = null;
      setSelectedCategory(null);
      setSelectedClient(null);
      setSelectedProject(null);
    } else {
      nextFilters[key] = null;
      if (key === 'client') setSelectedClient(null);
      if (key === 'project') setSelectedProject(null);
      if (key === 'priority') setSelectedPriority(null);
      if (key === 'status') setSelectedStatus(null);
      if (key === 'taskType') setSelectedTaskType(null);
      if (key === 'assignedBy') setSelectedAssignedBy(null);
      if (key === 'assignedTo') setSelectedAssignedTo(null);
      if (key === 'reviewer') setSelectedReviewer(null);
    }

    setAppliedFilters(nextFilters);
    persistFilters(nextFilters);
    fetchTasks(nextFilters);
  }

  // Active filter chips list
  const activeChips = useMemo(() => {
    const chips = [];

    if (appliedFilters.fromDate || appliedFilters.toDate) {
      const from = appliedFilters.fromDate ? appliedFilters.fromDate : '...';
      const to = appliedFilters.toDate ? appliedFilters.toDate : '...';
      chips.push({ key: 'dateRange', label: `${from} - ${to}` });
    }

    if (appliedFilters.category) {
      chips.push({ key: 'category', label: appliedFilters.category.label });
    }
    if (appliedFilters.client) {
      chips.push({ key: 'client', label: appliedFilters.client.label });
    }
    if (appliedFilters.project) {
      chips.push({ key: 'project', label: appliedFilters.project.label });
    }
    if (appliedFilters.priority) {
      chips.push({ key: 'priority', label: appliedFilters.priority.label });
    }
    if (appliedFilters.status) {
      chips.push({ key: 'status', label: appliedFilters.status.label });
    }
    if (appliedFilters.taskType) {
      chips.push({ key: 'taskType', label: appliedFilters.taskType.label });
    }
    if (appliedFilters.assignedBy) {
      chips.push({ key: 'assignedBy', label: `By: ${appliedFilters.assignedBy.label}` });
    }
    if (appliedFilters.assignedTo) {
      chips.push({ key: 'assignedTo', label: `To: ${appliedFilters.assignedTo.label}` });
    }
    if (appliedFilters.reviewer) {
      chips.push({ key: 'reviewer', label: `Reviewer: ${appliedFilters.reviewer.label}` });
    }

    return chips;
  }, [appliedFilters]);

  // Dynamic tab counts calculation
  const counts = useMemo(() => {
    let all = taskList.length;
    let completed = 0;
    let pending = 0;
    let ongoing = 0;

    taskList.forEach((t) => {
      const s = (t.status_name || t.status || '').toString().toLowerCase();
      if (s.includes('completed') || s === '13') completed++;
      else if (s.includes('pending') || s === '11') pending++;
      else if (s.includes('ongoing') || s === '12') ongoing++;
    });

    return { all, completed, pending, ongoing };
  }, [taskList]);

  // Filter tasks by active tab and search
  const filtered = taskList.filter((task) => {
    const statusName = (task.status_name || task.status || '').toLowerCase();
    let matchesTab = true;

    if (tab === 'completed') matchesTab = statusName.includes('completed') || task.status === '13';
    else if (tab === 'pending') matchesTab = statusName.includes('pending') || task.status === '11';
    else if (tab === 'ongoing') matchesTab = statusName.includes('ongoing') || task.status === '12';

    const title = (task.task_title || task.title || '').toLowerCase();
    const assignedBy = (task.assigned_by_name || task.createdBy || '').toLowerCase();
    const q = search.toLowerCase();

    const matchesSearch = !q || title.includes(q) || assignedBy.includes(q);
    return matchesTab && matchesSearch;
  });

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

  const tabsList = [
    { id: 'all', label: `All(${counts.all})` },
    { id: 'completed', label: `Completed(${counts.completed})` },
    { id: 'pending', label: `Pending(${counts.pending})` },
    { id: 'ongoing', label: `Ongoing(${counts.ongoing})` },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: '#FAF9FF',
        boxSizing: 'border-box',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* FIXED HEADER SECTION (Non-scrolling) */}
      <div style={{ flexShrink: 0 }}>
        <TopBar title="Task List" onBack={() => navigate(-1)} />

        {/* Search + Filter Button Toolbar */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '16px 20px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              padding: '10px 14px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
            }}
          >
            <Search size={18} color="#9CA3AF" style={{ flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search task..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                backgroundColor: 'transparent',
                fontSize: '14px',
                color: '#1F2937',
              }}
            />
          </div>

          <button
            onClick={handleOpenFilterModal}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #130046 0%, #2F00AC 100%)',
              color: '#FFFFFF',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(47, 0, 172, 0.25)',
              flexShrink: 0,
            }}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Active Applied Filter Chips Row */}
        {activeChips.length > 0 && (
          <div
            style={{
              display: 'flex',
              gap: '8px',
              padding: '0 20px 10px',
              overflowX: 'auto',
              alignItems: 'center',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
            }}
          >
            {activeChips.map((chip) => (
              <div
                key={chip.key}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#EFF6FF',
                  border: '1px solid #BFDBFE',
                  borderRadius: '20px',
                  padding: '5px 12px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#1D4ED8',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <span>{chip.label}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveChip(chip.key)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#EF4444',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    lineHeight: 1,
                    marginLeft: '2px',
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Filter Tabs with Dynamic Counts */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            padding: '0 20px 12px',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
          }}
        >
          {tabsList.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              style={{
                flexShrink: 0,
                padding: '8px 16px',
                borderRadius: '20px',
                backgroundColor: tab === item.id ? 'transparent' : '#EFEFEF',
                backgroundImage: tab === item.id ? 'linear-gradient(135deg, #130046 0%, #2F00AC 100%)' : 'none',
                border: tab === item.id ? 'none' : '1px solid #E5E7EB',
                color: tab === item.id ? '#FFFFFF' : '#4B5563',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* SCROLLABLE TASK CARDS CONTAINER ONLY */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          padding: '0 20px 100px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6B7280' }}>
            Loading tasks...
          </div>
        ) : filtered.length > 0 ? (
          filtered.map((task) => (
            <TaskCard
              key={task.task_id || task.id}
              task={task}
              onView={handleViewTask}
              onDelete={setTaskToDelete}
            />
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6B7280', fontSize: '14px' }}>
            No tasks found.
          </div>
        )}
      </div>

      {/* Filter Overlay */}
      <div
        onClick={() => setShowFilter(false)}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 10, 30, 0.45)',
          zIndex: 90,
          display: showFilter ? 'block' : 'none',
        }}
      />

      {/* Filter Sidebar Drawer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '380px',
          backgroundColor: '#FFFFFF',
          boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.15)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          transform: showFilter ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s ease',
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: '1px solid #E5E7EB',
            flexShrink: 0,
          }}
        >
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#130046' }}>Filters</h3>
          <button
            onClick={() => setShowFilter(false)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              color: '#6B7280',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            ✕
          </button>
        </div>

        {/* Drawer Form Body - Independent Smooth Scroll */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>From Date</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={{
                width: '100%',
                minHeight: '44px',
                borderRadius: '12px',
                border: '1px solid #E5E7EB',
                padding: '8px 12px',
                fontSize: '14px',
                color: '#1F2937',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>To Date</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={{
                width: '100%',
                minHeight: '44px',
                borderRadius: '12px',
                border: '1px solid #E5E7EB',
                padding: '8px 12px',
                fontSize: '14px',
                color: '#1F2937',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Category</label>
            <Select
              styles={selectStyles}
              options={categoryOptions}
              value={selectedCategory}
              onChange={(val) => {
                setSelectedCategory(val);
                setSelectedClient(null);
                setSelectedProject(null);
              }}
              isLoading={loadingCategories}
              isClearable
              placeholder="All Categories"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Client</label>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Project</label>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Priority</label>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Status</label>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Task Type</label>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Assigned By</label>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Assigned To</label>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Reviewer</label>
            <Select
              styles={selectStyles}
              options={reviewerOptions}
              value={selectedReviewer}
              onChange={setSelectedReviewer}
              isLoading={loadingReviewer}
              isClearable
              placeholder="Select Reviewer"
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
            />
          </div>
        </div>

        {/* Drawer Sticky Footer Actions */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '16px 20px',
            borderTop: '1px solid #E5E7EB',
            backgroundColor: '#FFFFFF',
            flexShrink: 0,
          }}
        >
          <button
            onClick={handleResetFilters}
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '12px',
              border: '1px solid #130046',
              backgroundColor: '#FFFFFF',
              color: '#130046',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>

          <button
            onClick={handleApplyFilters}
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #130046 0%, #2F00AC 100%)',
              color: '#FFFFFF',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(47, 0, 172, 0.25)',
            }}
          >
            Apply
          </button>
        </div>
      </div>
      <DeleteTaskModal
        task={taskToDelete}
        deleting={deleting}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleDeleteTask}
      />
    </div>
  );
}