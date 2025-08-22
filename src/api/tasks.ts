import axios from 'axios';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Task } from '../types/task';

const api = axios.create({
  baseURL: '/api/tasks',
});

export const fetchTasks = async (): Promise<Task[]> => {
  const { data } = await api.get('/');
  return data;
};

export const addTaskApi = async (title: string) => {
  const { data } = await api.post('/', { title });
  return data;
};

export const toggleTaskApi = async (id: string) => {
  const { data } = await api.put('/', { id });
  return data;
};

export const useTasks = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  const addTask = useMutation({
    mutationFn: addTaskApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  const toggleTask = useMutation({
    mutationFn: toggleTaskApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  return { ...query, addTask, toggleTask };
};
