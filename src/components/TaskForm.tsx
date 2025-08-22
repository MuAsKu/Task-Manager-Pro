import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TaskFormData, taskSchema } from '../utils/validation';

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
}

export const TaskForm = ({ onSubmit }: TaskFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="task-form">
      <input 
        {...register('title')} 
        placeholder="Название задачи"
        className={`form__input ${errors.title ? 'form__input--error' : ''}`}
      />
      {errors.title && <p className="form__error">{errors.title.message}</p>}
      <button type="submit" className="btn btn--primary">
        Добавить
      </button>
    </form>
  );
};