import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().min(3, 'Минимум 3 символа'),
});

export type TaskFormData = z.infer<typeof taskSchema>;
