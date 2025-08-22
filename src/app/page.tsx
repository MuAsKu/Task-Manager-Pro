'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTasks } from '../api/tasks';
import { TaskForm } from '../components/TaskForm';
import { TaskCard } from '../components/TaskCard';

const queryClient = new QueryClient();

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <TaskManager />
    </QueryClientProvider>
  );
}

function TaskManager() {
  const { data: tasks = [], isLoading, isError, addTask, toggleTask } = useTasks();

  const handleAddTask = (data: { title: string }) => {
    addTask.mutate(data.title);
  };

  if (isLoading) return <p>Загрузка...</p>;
  if (isError) return <p>Ошибка при загрузке задач</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '1rem' }}>
      <h1>Task Manager Pro</h1>
      <TaskForm onSubmit={handleAddTask} />
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={() => toggleTask.mutate(task.id)}
        />
      ))}
    </div>
  );
}
