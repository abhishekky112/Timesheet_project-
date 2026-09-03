import { Home, ListChecks, PlusCircle, Bell, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const items = [
  { id: 'dashboard', label: 'Home', icon: Home, path: '/dashboard' },
  { id: 'list', label: 'Tasks', icon: ListChecks, path: '/tasks' },
  { id: 'create', label: 'Create', icon: PlusCircle, path: '/create-task' },
  { id: 'notifications', label: 'Alerts', icon: Bell, path: null },
  { id: 'profile', label: 'Profile', icon: User, path: null },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  function isActive(item) {
    if (item.id === 'dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard';
    }
    return item.path ? location.pathname === item.path : false;
  }

  function handleClick(item) {
    if (item.path) navigate(item.path);
  }

  return (
    <nav className="bottom-nav">
      {items.map((item) => {
        const { id, label, icon: Icon } = item;
        const active = isActive(item);
        return (
          <button
            key={id}
            className={`nav-item${active ? ' active' : ''}`}
            onClick={() => handleClick(item)}
          >
            <Icon size={20} strokeWidth={active ? 2.4 : 2} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
