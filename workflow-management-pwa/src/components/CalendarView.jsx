// import { useState, useMemo } from 'react';
// import { useNavigate, useLocation } from "react-router-dom";
// import { ChevronLeft, ChevronDown, ChevronUp, X } from 'lucide-react';
// import { tasks } from '../data/mockData';
// import TopBar from './TopBar';
// import "../styles/calendar.css";

// const MONTHS = [
//   'January', 'February', 'March', 'April', 'May', 'June',
//   'July', 'August', 'September', 'October', 'November', 'December'
// ];

// const YEARS = Array.from({ length: 12 }, (_, i) => 2020 + i);

// const STATUS_CONFIG = {
//   PENDING: { color: '#E8752F', bg: '#FFF5EE', border: '#E8752F' },
//   ONGOING: { color: '#3B82F6', bg: '#EFF6FF', border: '#3B82F6' },
//   COMPLETED: { color: '#10B981', bg: '#ECFDF5', border: '#10B981' },
// };

// export default function CalendarView({ onBack, onViewTask }) {
//   const navigate = useNavigate();

//   const [selectedMonth, setSelectedMonth] = useState(6);
//   const [selectedYear, setSelectedYear] = useState(2026);
//   const [selectedDate, setSelectedDate] = useState(14);

//   const [pickerStep, setPickerStep] = useState(null);
//   const [tempYear, setTempYear] = useState(selectedYear);

//   // Toggle filter state: 'all' or 'byProject'
//   const [viewMode, setViewMode] = useState('all');

//   // Track which project groups are expanded
//   const [expandedGroups, setExpandedGroups] = useState({});

//   const calendarDays = useMemo(() => {
//     const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
//     const firstDayOfWeek = new Date(selectedYear, selectedMonth, 1).getDay();

//     const days = [];
//     for (let i = 0; i < firstDayOfWeek; i++) {
//       days.push({ day: null, empty: true });
//     }

//     for (let d = 1; d <= daysInMonth; d++) {
//       let badge = null;
//       let badgeBg = null;
//       // Colored patches: array of status colors for each date
//       let statusPatches = [];

//       if (selectedMonth === 6 && selectedYear === 2026) {
//         if (d === 8) {
//           badge = 10;
//           badgeBg = '#44C596';
//           statusPatches = ['#10B981', '#E8752F', '#3B82F6'];
//         }
//         if (d === 9) {
//           badge = 2;
//           badgeBg = '#FF6B6B';
//           statusPatches = ['#E8752F', '#3B82F6'];
//         }
//         if (d === 10) {
//           badge = 5;
//           badgeBg = '#3B82F6';
//           statusPatches = ['#3B82F6', '#10B981'];
//         }
//         if (d === 14) {
//           badge = 12;
//           badgeBg = '#130046';
//           statusPatches = ['#E8752F', '#3B82F6', '#10B981'];
//         }
//         if (d === 21) {
//           statusPatches = ['#E8752F'];
//         }
//       }

//       days.push({ day: d, badge, badgeBg, statusPatches });
//     }

//     const targetTotal = days.length > 35 ? 42 : 35;
//     const trailingCount = targetTotal - days.length;
//     for (let i = 0; i < trailingCount; i++) {
//       days.push({ day: null, empty: true });
//     }

//     return days;
//   }, [selectedMonth, selectedYear]);

//   const calendarTasks = [
//     {
//       id: 'ct1',
//       title: 'Create an Web UI for Task Entry',
//       assignedBy: 'Shailesh Narayan Phadke',
//       desc: 'Lorem ipsum dolor sit amet consectetur.dolor sit amet cons.....',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'PENDING',
//       project: 'Workflow Management',
//     },
//     {
//       id: 'ct2',
//       title: 'Create an Web UI for Task Entry',
//       assignedBy: 'Shailesh Narayan Phadke',
//       desc: 'Lorem ipsum dolor sit amet consectetur.dolor sit amet cons.....',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'ONGOING',
//       project: 'Workflow Management',
//     },
//     {
//       id: 'ct3',
//       title: 'Create an Web UI for Task Entry',
//       assignedBy: 'Shailesh Narayan Phadke',
//       desc: 'Lorem ipsum dolor sit amet consectetur.dolor sit amet cons.....',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'COMPLETED',
//       project: 'Workflow Management',
//     },
//     {
//       id: 'ct4',
//       title: 'Create an Web UI for Task Entry',
//       assignedBy: 'Shailesh Narayan Phadke',
//       desc: 'Lorem ipsum dolor sit amet consectetur.dolor sit amet cons.....',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'PENDING',
//       project: 'Workflow Management',
//     },
//     {
//       id: 'ct5',
//       title: 'Timesheet Report Generation',
//       assignedBy: 'Rajesh Kumar',
//       desc: 'Generate weekly timesheet reports for all departments......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'ONGOING',
//       project: 'Timesheet',
//     },
//     {
//       id: 'ct6',
//       title: 'Timesheet Dashboard Updates',
//       assignedBy: 'Rajesh Kumar',
//       desc: 'Update the timesheet dashboard with new charts and filters......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'PENDING',
//       project: 'Timesheet',
//     },
//     {
//       id: 'ct7',
//       title: 'Employee Hours Validation',
//       assignedBy: 'Shailesh Narayan Phadke',
//       desc: 'Validate employee work hours against project allocations......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'COMPLETED',
//       project: 'Timesheet',
//     },
//     {
//       id: 'ct8',
//       title: 'Overtime Tracking Module',
//       assignedBy: 'Rajesh Kumar',
//       desc: 'Implement overtime tracking and approval workflow......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'ONGOING',
//       project: 'Timesheet',
//     },
//     {
//       id: 'ct9',
//       title: 'Leave Integration Setup',
//       assignedBy: 'Shailesh Narayan Phadke',
//       desc: 'Integrate leave management system with timesheet module......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'PENDING',
//       project: 'Timesheet',
//     },
//     {
//       id: 'ct10',
//       title: 'Salary Calculation Module',
//       assignedBy: 'Finance Team',
//       desc: 'Build salary calculation engine with tax deductions......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'ONGOING',
//       project: 'Payroll',
//     },
//     {
//       id: 'ct11',
//       title: 'Payslip Template Design',
//       assignedBy: 'Finance Team',
//       desc: 'Design and implement payslip PDF generation templates......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'PENDING',
//       project: 'Payroll',
//     },
//     {
//       id: 'ct12',
//       title: 'Tax Compliance Report',
//       assignedBy: 'Finance Team',
//       desc: 'Generate quarterly tax compliance reports for audit......',
//       due: `${selectedDate || 1} ${MONTHS[selectedMonth].toUpperCase()} ${selectedYear}`,
//       status: 'COMPLETED',
//       project: 'Payroll',
//     },
//   ];

//   // Group tasks by project
//   const groupedByProject = useMemo(() => {
//     const groups = {};
//     calendarTasks.forEach((task) => {
//       if (!groups[task.project]) {
//         groups[task.project] = [];
//       }
//       groups[task.project].push(task);
//     });
//     return groups;
//   }, [selectedDate, selectedMonth, selectedYear]);

//   // Group tasks by status
//   const groupedByStatus = useMemo(() => {
//     const order = ['Pending', 'Ongoing', 'Completed'];
//     const groups = {
//       Pending: [],
//       Ongoing: [],
//       Completed: [],
//     };
//     calendarTasks.forEach((task) => {
//       const statusKey = task.status
//         ? task.status.charAt(0).toUpperCase() + task.status.slice(1).toLowerCase()
//         : 'Pending';
//       if (!groups[statusKey]) {
//         groups[statusKey] = [];
//       }
//       groups[statusKey].push(task);
//     });
//     return groups;
//   }, [selectedDate, selectedMonth, selectedYear]);

//   // Track expanded state using prefix so keys don't collide
//   const toggleGroupKey = (key) => {
//     setExpandedGroups((prev) => ({
//       ...prev,
//       [key]: prev[key] === undefined ? false : !prev[key],
//     }));
//   };

//   const isGroupKeyExpanded = (key) => {
//     return expandedGroups[key] === undefined ? true : expandedGroups[key];
//   };

//   const openPicker = () => {
//     setTempYear(selectedYear);
//     setPickerStep('year');
//   };

//   const selectYear = (yr) => {
//     setTempYear(yr);
//     setPickerStep('month');
//   };

//   const selectMonth = (monthIdx) => {
//     setSelectedYear(tempYear);
//     setSelectedMonth(monthIdx);
//     setSelectedDate(1);
//     setPickerStep(null);
//   };

//   const getStatusConfig = (status) => {
//     return STATUS_CONFIG[status] || STATUS_CONFIG.PENDING;
//   };

//   const renderTaskCard = (t, idx) => {
//     const config = getStatusConfig(t.status);
//     return (
//       <div
//         key={t.id + idx}
//         className="cal-task-card"
//         style={{ borderLeft: `4px solid ${config.border}` }}
//       >
//         <div className="cal-task-card-header">
//           <h3 className="cal-task-name">{t.title}</h3>
//           <span
//             className="cal-task-status-badge"
//             style={{ color: config.color, backgroundColor: config.bg }}
//           >
//             <span className="status-dot" style={{ backgroundColor: config.color }} />
//             {t.status}
//           </span>
//         </div>

//         <div className="cal-task-assigned">
//           Assigned By :- {t.assignedBy}
//         </div>
//         <div className="cal-task-desc">
//           Desc:- {t.desc}
//         </div>

//         <div className="cal-task-card-footer">
//           <div className="cal-task-due">
//             DUE : {t.due}
//           </div>
//           <button
//             className="cal-task-view-btn"
//             onClick={() => onViewTask && onViewTask(tasks[0])}
//           >
//             View
//           </button>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="calendar-page-container">
//       <div className="cal-header-sticky">
//            <TopBar title="Calendar" onBack={() => navigate(-1)} />

//         <div className="cal-month-selector" onClick={openPicker}>
//           <span className="cal-month-text">{MONTHS[selectedMonth]}, {selectedYear}</span>
//           <ChevronDown size={20} color="#130046" />
//         </div>
//       </div>

//       {pickerStep && (
//         <div className="picker-backdrop" onClick={() => setPickerStep(null)}>
//           <div className="picker-modal" onClick={(e) => e.stopPropagation()}>
//             <div className="picker-header">
//               <span className="picker-title">
//                 {pickerStep === 'year' ? 'Select Year' : `Select Month (${tempYear})`}
//               </span>
//               <button className="picker-close" onClick={() => setPickerStep(null)}>
//                 <X size={18} color="#555577" />
//               </button>
//             </div>

//             {pickerStep === 'year' && (
//               <div className="picker-grid year-grid">
//                 {YEARS.map((yr) => (
//                   <button
//                     key={yr}
//                     className={`picker-item ${yr === tempYear ? 'active' : ''}`}
//                     onClick={() => selectYear(yr)}
//                   >
//                     {yr}
//                   </button>
//                 ))}
//               </div>
//             )}

//             {pickerStep === 'month' && (
//               <div className="picker-grid month-grid">
//                 {MONTHS.map((m, idx) => (
//                   <button
//                     key={m}
//                     className={`picker-item ${idx === selectedMonth && tempYear === selectedYear ? 'active' : ''}`}
//                     onClick={() => selectMonth(idx)}
//                   >
//                     {m.slice(0, 3)}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       <div className="cal-scrollable-body">
//         <div className="cal-card-wrapper">
//           <div className="cal-card">
//             <div className="cal-week-row">
//               {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
//                 <div key={idx} className="cal-week-cell">{day}</div>
//               ))}
//             </div>

//             <div className="cal-days-grid">
//               {calendarDays.map((item, index) => {
//                 if (item.empty) {
//                   return <div key={index} className="cal-day-cell empty-hatch" />;
//                 }
//                 const isSelected = selectedDate === item.day;
//                 return (
//                   <div
//                     key={index}
//                     className={`cal-day-cell ${isSelected ? 'selected-day' : ''}`}
//                     onClick={() => setSelectedDate(item.day)}
//                   >
//                     <span className="cal-day-num">{item.day}</span>
//                     {item.badge && (
//                       <span
//                         className="cal-day-badge"
//                         style={{ backgroundColor: '#DFF3FF', color: '#130046' }}
//                       >
//                         {item.badge}
//                       </span>
//                     )}
//                     {/* Colored status patches below the date */}
//                     {item.statusPatches && item.statusPatches.length > 0 && (
//                       <div className="cal-day-patches">
//                         {item.statusPatches.map((color, pIdx) => (
//                           <span
//                             key={pIdx}
//                             className="cal-day-patch"
//                             style={{ backgroundColor: color }}
//                           />
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="cal-tasks-section">
//         <div className="cal-tasks-header">
//           <h2 className="cal-tasks-title">Task({calendarTasks.length})</h2>

//           {/* Toggle Filter */}
//           <div className="cal-toggle-filter">
//             <button
//               className={`cal-toggle-btn ${viewMode === 'all' ? 'active' : ''}`}
//               onClick={() => setViewMode('all')}
//             >
//               All Task
//             </button>
//             <button
//               className={`cal-toggle-btn ${viewMode === 'byProject' ? 'active' : ''}`}
//               onClick={() => setViewMode('byProject')}
//             >
//               By Project
//             </button>
//             <button
//               className={`cal-toggle-btn ${viewMode === 'status' ? 'active' : ''}`}
//               onClick={() => setViewMode('status')}
//             >
//               Status
//             </button>
//           </div>

//           <button className="cal-view-all">View all</button>
//         </div>

//         {/* All Tasks View */}
//         {viewMode === 'all' && (
//           <div className="cal-tasks-list">
//             {calendarTasks.map((t, idx) => renderTaskCard(t, idx))}
//           </div>
//         )}

//         {/* By Project View */}
//         {viewMode === 'byProject' && (
//           <div className="cal-project-groups">
//             {Object.entries(groupedByProject).map(([project, projectTasks]) => {
//               const groupKey = `project_${project}`;
//               const expanded = isGroupKeyExpanded(groupKey);
//               return (
//                 <div key={groupKey} className="cal-project-group">
//                   <div
//                     className={`cal-project-group-header ${expanded ? 'expanded' : ''}`}
//                     onClick={() => toggleGroupKey(groupKey)}
//                   >
//                     <h3 className="cal-project-group-title">
//                       {project}({projectTasks.length})
//                     </h3>
//                     {expanded ? (
//                       <ChevronUp size={20} color="#130046" />
//                     ) : (
//                       <ChevronDown size={20} color="#130046" />
//                     )}
//                   </div>

//                   {expanded && (
//                     <div className="cal-project-group-tasks">
//                       {projectTasks.map((t, idx) => renderTaskCard(t, idx))}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}

//         {/* Status View */}
//         {viewMode === 'status' && (
//           <div className="cal-project-groups">
//             {Object.entries(groupedByStatus).map(([statusLabel, statusTasks]) => {
//               const groupKey = `status_${statusLabel}`;
//               const expanded = isGroupKeyExpanded(groupKey);
//               return (
//                 <div key={groupKey} className="cal-project-group">
//                   <div
//                     className={`cal-project-group-header ${expanded ? 'expanded' : ''}`}
//                     onClick={() => toggleGroupKey(groupKey)}
//                   >
//                     <h3 className="cal-project-group-title">
//                       {statusLabel}({statusTasks.length})
//                     </h3>
//                     {expanded ? (
//                       <ChevronUp size={20} color="#130046" />
//                     ) : (
//                       <ChevronDown size={20} color="#130046" />
//                     )}
//                   </div>

//                   {expanded && (
//                     <div className="cal-project-group-tasks">
//                       {statusTasks.map((t, idx) => renderTaskCard(t, idx))}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }












import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import TopBar from './TopBar';
import api from '../data/api';
import '../styles/calendar.css';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const YEARS = Array.from({ length: 12 }, (_, i) => 2020 + i);

const STATUS_CONFIG = {
  PENDING: { color: '#E8752F', bg: '#FFF5EE', border: '#E8752F' },
  ONGOING: { color: '#3B82F6', bg: '#EFF6FF', border: '#3B82F6' },
  COMPLETED: { color: '#10B981', bg: '#ECFDF5', border: '#10B981' },
};

function getStatusConfig(label) {
  const key = (label || '').toString().toUpperCase();
  return STATUS_CONFIG[key] || STATUS_CONFIG.PENDING;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatDateKey(year, monthIdx, day) {
  return `${year}-${pad2(monthIdx + 1)}-${pad2(day)}`;
}

function formatDueDate(task) {
  const raw = task.individual_due_date || task.target_date;
  if (!raw) return '-';
  const d = new Date(raw.toString().replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return raw;
  return `${d.getDate()} ${MONTHS[d.getMonth()].toUpperCase().slice(0, 3)} ${d.getFullYear()}`;
}

export default function CalendarView({ onBack, onViewTask, onViewAll }) {
  const navigate = useNavigate();

  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  

  const [pickerStep, setPickerStep] = useState(null);
  const [tempYear, setTempYear] = useState(selectedYear);

  const [viewMode, setViewMode] = useState('all');
  const [expandedGroups, setExpandedGroups] = useState({});

  const [calendarCounts, setCalendarCounts] = useState({});
  const [taskList, setTaskList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(today.getDate());
  const [dateSelected, setDateSelected] = useState(false);

  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
  const executiveId = Number(userInfo.Employee_Cd);

  const filterType = viewMode === 'byProject' ? 'project' : viewMode === 'status' ? 'status' : 'all';

  const fetchCalendarData = useCallback(() => {
    if (!executiveId) return;

    setLoading(true);
    setError(null);

    const payload = {
        month: selectedMonth + 1,
        year: selectedYear,
        executive_id: executiveId,
        filter_type: filterType,
        selected_date: dateSelected
        ? formatDateKey(selectedYear, selectedMonth, selectedDate)
        : "",
      };

    api
      .post('get-datewisetask-list-and-summary', payload)
      .then(({ data: body }) => {
        if (!body?.status) {
          setError(body?.message || 'Failed to load tasks.');
          setCalendarCounts({});
          setTaskList([]);
          return;
        }

        const counts = {};
        (body.data?.calendar || []).forEach((c) => {
          counts[c.task_date] = Number(c.task_count) || 0;
        });
        setCalendarCounts(counts);
        setTaskList(body.data?.task_list || []);
      })
      .catch((err) => {
        console.error('Failed to load calendar tasks', err);
        setError('Failed to load tasks.');
        setTaskList([]);
      })
      .finally(() => setLoading(false));
  }, [selectedMonth, selectedYear, selectedDate, filterType, executiveId]);

  useEffect(() => {
    fetchCalendarData();
  }, [fetchCalendarData]);

  const calendarDays = useMemo(() => {
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const firstDayOfWeek = new Date(selectedYear, selectedMonth, 1).getDay();

    const days = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push({ day: null, empty: true });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = formatDateKey(selectedYear, selectedMonth, d);
      days.push({ day: d, dateKey, count: calendarCounts[dateKey] || 0 });
    }

    const targetTotal = days.length > 35 ? 42 : 35;
    const trailingCount = targetTotal - days.length;
    for (let i = 0; i < trailingCount; i++) {
      days.push({ day: null, empty: true });
    }

    return days;
  }, [selectedMonth, selectedYear, calendarCounts]);

  const toggleGroupKey = (key) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [key]: prev[key] === undefined ? false : !prev[key],
    }));
  };

  const isGroupKeyExpanded = (key) => (expandedGroups[key] === undefined ? true : expandedGroups[key]);

  const openPicker = () => {
    setTempYear(selectedYear);
    setPickerStep('year');
  };

  const selectYear = (yr) => {
    setTempYear(yr);
    setPickerStep('month');
  };

  const selectMonth = (monthIdx) => {
    setSelectedYear(tempYear);
    setSelectedMonth(monthIdx);
    setSelectedDate(1);
    setPickerStep(null);
  };

  const handleTaskClick = (t) => {
    if (onViewTask) {
      onViewTask(t);
    } else {
      navigate('/task-details', {
        state: {
          task: t,
          taskId: t.task_id || t.id,
        },
      });
    }
  };

  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll();
    } else {
      setViewMode('all');
      navigate('/tasks');
    }
  };

  const renderTaskCard = (t) => {
    const config = getStatusConfig(t.status_label || t.status_name || t.status);
    const assignedText = t.assigned_by_name || t.added_by_name || t.project_name || '—';
    const descText = t.task_description || t.description || '—';

    return (
      <div key={t.task_id || t.id} className="cal-task-card" style={{ borderLeft: `4px solid ${config.border}` }}>
        <div className="cal-task-card-header">
          <h3 className="cal-task-name">{t.task_title || t.title || 'Untitled Task'}</h3>
          <span className="cal-task-status-badge" style={{ color: config.color, backgroundColor: config.bg }}>
            <span className="status-dot" style={{ backgroundColor: config.color }} />
            {t.status_label || t.status_name || 'PENDING'}
          </span>
        </div>

        <div className="cal-task-assigned">Assigned By :- {assignedText}</div>
        <div className="cal-task-desc" title={descText}>
          Desc:- {descText}
        </div>

        <div className="cal-task-card-footer">
          <div className="cal-task-due">DUE : {formatDueDate(t)}</div>
          <button className="cal-task-view-btn" onClick={() => handleTaskClick(t)}>
            View
          </button>
        </div>
      </div>
    );
  };

  const isGrouped = filterType !== 'all';
  const flatTasks = !isGrouped ? taskList : [];
  const groupedTasks = isGrouped ? taskList : [];

  const totalTaskCount = isGrouped
    ? groupedTasks.reduce((sum, g) => sum + (g.total ?? (g.tasks?.length || 0)), 0)
    : flatTasks.length;

  return (
    <div className="calendar-page-container">
      <div className="cal-header-sticky">
        <TopBar title="Calendar" onBack={() => (onBack ? onBack() : navigate(-1))} />

        <div className="cal-month-selector" onClick={openPicker}>
          <span className="cal-month-text">
            {MONTHS[selectedMonth]}, {selectedYear}
          </span>
          <ChevronDown size={20} color="#130046" />
        </div>
      </div>

      {pickerStep && (
        <div className="picker-backdrop" onClick={() => setPickerStep(null)}>
          <div className="picker-modal" onClick={(e) => e.stopPropagation()}>
            <div className="picker-header">
              <span className="picker-title">
                {pickerStep === 'year' ? 'Select Year' : `Select Month (${tempYear})`}
              </span>
              <button className="picker-close" onClick={() => setPickerStep(null)}>
                <X size={18} color="#555577" />
              </button>
            </div>

            {pickerStep === 'year' && (
              <div className="picker-grid year-grid">
                {YEARS.map((yr) => (
                  <button
                    key={yr}
                    className={`picker-item ${yr === tempYear ? 'active' : ''}`}
                    onClick={() => selectYear(yr)}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            )}

            {pickerStep === 'month' && (
              <div className="picker-grid month-grid">
                {MONTHS.map((m, idx) => (
                  <button
                    key={m}
                    className={`picker-item ${idx === selectedMonth && tempYear === selectedYear ? 'active' : ''}`}
                    onClick={() => selectMonth(idx)}
                  >
                    {m.slice(0, 3)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="cal-scrollable-body">
        <div className="cal-card-wrapper">
          <div className="cal-card">
            <div className="cal-week-row">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                <div key={idx} className="cal-week-cell">
                  {day}
                </div>
              ))}
            </div>

            <div className="cal-days-grid">
              {calendarDays.map((item, index) => {
                if (item.empty) {
                  return <div key={index} className="cal-day-cell empty-hatch" />;
                }
                const isSelected = selectedDate === item.day;
                return (
                  <div
                    key={index}
                    className={`cal-day-cell ${isSelected ? 'selected-day' : ''}`}
                    onClick={() => {
                      setSelectedDate(item.day);
                      setDateSelected(true);
                    }}
                  >
                    <span className="cal-day-num">{item.day}</span>
                    {item.count > 0 && (
                      <span
                        className="cal-day-badge"
                        style={{ backgroundColor: isSelected ? '#FFFFFF' : '#DFF3FF', color: '#130046' }}
                      >
                        {item.count}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="cal-tasks-section">
        <div className="cal-tasks-header">
          <h2 className="cal-tasks-title">Task({totalTaskCount})</h2>

          <div className="cal-tasks-header-actions">
            <div className="cal-toggle-filter">
              <button
                className={`cal-toggle-btn ${viewMode === 'all' ? 'active' : ''}`}
                onClick={() => setViewMode('all')}
              >
                All Task
              </button>
              <button
                className={`cal-toggle-btn ${viewMode === 'byProject' ? 'active' : ''}`}
                onClick={() => setViewMode('byProject')}
              >
                By Project
              </button>
              <button
                className={`cal-toggle-btn ${viewMode === 'status' ? 'active' : ''}`}
                onClick={() => setViewMode('status')}
              >
                Status
              </button>
            </div>

            <button className="cal-view-all-btn" onClick={handleViewAll}>
              View all
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '30px 16px', color: '#6B7280' }}>
            Loading tasks...
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '30px 16px', color: '#DC2626' }}>{error}</div>
        ) : !isGrouped ? (
          flatTasks.length > 0 ? (
            <div className="cal-tasks-list">{flatTasks.map((t) => renderTaskCard(t))}</div>
          ) : (
            <div style={{ textAlign: 'center', padding: '30px 16px', color: '#6B7280' }}>
              No tasks for this date.
            </div>
          )
        ) : groupedTasks.length > 0 ? (
          <div className="cal-project-groups">
            {groupedTasks.map((group) => {
              const groupKey = `${filterType}_${group.group_key}`;
              const expanded = isGroupKeyExpanded(groupKey);
              return (
                <div key={groupKey} className="cal-project-group">
                  <div
                    className={`cal-project-group-header ${expanded ? 'expanded' : ''}`}
                    onClick={() => toggleGroupKey(groupKey)}
                  >
                    <h3 className="cal-project-group-title">
                      {group.group_name}({group.total ?? group.tasks?.length ?? 0})
                    </h3>
                    {expanded ? (
                      <ChevronUp size={20} color="#130046" />
                    ) : (
                      <ChevronDown size={20} color="#130046" />
                    )}
                  </div>

                  {expanded && (
                    <div className="cal-project-group-tasks">
                      {(group.tasks || []).map((t) => renderTaskCard(t))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '30px 16px', color: '#6B7280' }}>
            No tasks for this date.
          </div>
        )}
      </div>
    </div>
  );
}
