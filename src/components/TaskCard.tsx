import { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
}

export const TaskCard = ({ task, onToggle }: TaskCardProps) => {
  return (
    <div className="task-card">
      <div className="task-card__content">
        <span className={task.completed ? 'task-card__title--completed' : 'task-card__title'}>
          {task.title}
        </span>
      </div>
      <button 
        onClick={() => onToggle(task.id)} 
        className="task-card__toggle"
      >
        {task.completed ? '✅' : '❌'}
      </button>
    </div>
  );
};