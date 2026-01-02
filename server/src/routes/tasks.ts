import { Router, Request, Response } from 'express';
import { taskStore } from '../data';
import { ApiResponse, Task, CreateTaskDto, UpdateTaskDto } from '../types';

const router = Router();

// GET /api/tasks - List all tasks
router.get('/', (_req: Request, res: Response<ApiResponse<Task[]>>) => {
  const tasks = taskStore.getAll();
  res.json({ success: true, data: tasks });
});

// GET /api/tasks/:id - Get single task
router.get('/:id', (req: Request, res: Response<ApiResponse<Task>>) => {
  const task = taskStore.getById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, error: 'Task not found' });
  }
  res.json({ success: true, data: task });
});

// POST /api/tasks - Create task
router.post('/', (req: Request<{}, {}, CreateTaskDto>, res: Response<ApiResponse<Task>>) => {
  const { title, description, priority } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ success: false, error: 'Title is required' });
  }

  const task = taskStore.create({
    title: title.trim(),
    description: description?.trim(),
    priority,
  });

  res.status(201).json({ success: true, data: task, message: 'Task created' });
});

// PUT /api/tasks/:id - Update task
router.put('/:id', (req: Request<{ id: string }, {}, UpdateTaskDto>, res: Response<ApiResponse<Task>>) => {
  const { title, description, status, priority } = req.body;

  const task = taskStore.update(req.params.id, {
    ...(title !== undefined && { title: title.trim() }),
    ...(description !== undefined && { description: description.trim() }),
    ...(status !== undefined && { status }),
    ...(priority !== undefined && { priority }),
  });

  if (!task) {
    return res.status(404).json({ success: false, error: 'Task not found' });
  }

  res.json({ success: true, data: task, message: 'Task updated' });
});

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', (req: Request, res: Response<ApiResponse<null>>) => {
  const deleted = taskStore.delete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, error: 'Task not found' });
  }
  res.json({ success: true, message: 'Task deleted' });
});

// POST /api/tasks/reset - Reset to sample data (demo feature)
router.post('/reset', (_req: Request, res: Response<ApiResponse<Task[]>>) => {
  taskStore.reset();
  const tasks = taskStore.getAll();
  res.json({ success: true, data: tasks, message: 'Tasks reset to sample data' });
});

export default router;
