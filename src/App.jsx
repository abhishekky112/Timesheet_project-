import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import Dashboard from "./components/Dashboard";
import TaskList from "./components/TaskList";
import CreateTask from "./components/CreateTask";
import PreviewTask from "./components/PreviewTask";
import TaskDetail from "./components/TaskDetail";
// import BottomNav from "./components/BottomNav";
import CalendarView from "./components/CalendarView";
import TemplateCard from "./components/TemplateCard";
import TaskVerification from "./components/TaskVerification";
import PerformanceReport from "./components/Timesheet/PerformanceReport/PerformanceReport";  //timesheet route config 
import "./styles/app.css";

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const path = location.pathname;

  const showBottomNav = path === "/" || path === "/dashboard" || path === "/tasks";
  const showFab = path === "/tasks";

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path="/preview-task" element={<PreviewTask />} />
        <Route path="/task-details" element={<TaskDetail />} />
        <Route path="/CalendarView" element={<CalendarView />} />
        <Route path="/TemplateCard" element={<TemplateCard />} />
        <Route path="/verification" element={<TaskVerification />} />
        <Route path="/performance-report"element={<PerformanceReport />}/>  //timesheet coment 
      </Routes>

      {showFab && (
        <button className="fab" onClick={() => navigate("/create-task")} aria-label="Create task">
          <Plus size={24} />
        </button>
      )}

      {/* {showBottomNav && <BottomNav />} */}
    </div>
  );
}

export default App;
