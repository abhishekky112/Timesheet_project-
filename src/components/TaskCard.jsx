const statusLabel = {
  ongoing: 'ONGOING',
  pending: 'PENDING',
  completed: 'COMPLETED',
  overdue: 'OVERDUE',
};

export default function TaskCard({ task, onView }) {
  return (
    <div className={`task-card task-${task.status}`}>
      <div className="task-card-top">
        <div>
          <div className="task-title" style={{marginBottom:'5px'}}>{task.title}</div>
          <div className="task-assignedby" style={{color:'#004AC6', fontWeight:'800'} }>Assigned By :- {task.createdBy}</div>
        </div>
        <span className={`badge badge-${task.status}`}>{statusLabel[task.status]}</span>
      </div>
      <div className="task-desc">Desc:- {task.description}</div>
      <div className="task-card-bottom">
        <div className="task-due">DUE : {task.dueDate}</div>
        <button className="view-link" onClick={() => onView(task)}>View</button>
      </div>
    </div>
  );
}
