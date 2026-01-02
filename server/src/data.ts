import { Task } from './types';
import { v4 as uuidv4 } from 'uuid';

// In-memory data store (resets on server restart - intentional for demo)
const tasks: Map<string, Task> = new Map();

// Seed with sample data
function seedData(): void {
  const sampleTasks: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>[] = [
    {
      title: 'Set up Express.js server',
      description: 'Initialize Express with TypeScript and configure middleware',
      status: 'completed',
      priority: 'high',
    },
    {
      title: 'Build React frontend',
      description: 'Create Vite + React + TypeScript project with components',
      status: 'completed',
      priority: 'high',
    },
    {
      title: 'Connect API to frontend',
      description: 'Implement fetch calls and state management',
      status: 'completed',
      priority: 'medium',
    },
    {
      title: 'Add Tailwind CSS styling',
      description: 'Style the application with Tailwind utilities',
      status: 'completed',
      priority: 'medium',
    },
    {
      title: 'Deploy to production',
      description: 'Configure Nginx reverse proxy and Supervisor',
      status: 'in-progress',
      priority: 'high',
    },
    {
      title: 'Add unit tests',
      description: 'Write tests for API endpoints and React components',
      status: 'pending',
      priority: 'low',
    },
  ];

  sampleTasks.forEach((task) => {
    const id = uuidv4();
    const now = new Date().toISOString();
    tasks.set(id, {
      ...task,
      id,
      createdAt: now,
      updatedAt: now,
    });
  });
}

// Initialize with sample data
seedData();

export const taskStore = {
  getAll: (): Task[] => Array.from(tasks.values()),

  getById: (id: string): Task | undefined => tasks.get(id),

  create: (data: { title: string; description?: string; priority?: Task['priority'] }): Task => {
    const id = uuidv4();
    const now = new Date().toISOString();
    const task: Task = {
      id,
      title: data.title,
      description: data.description || '',
      status: 'pending',
      priority: data.priority || 'medium',
      createdAt: now,
      updatedAt: now,
    };
    tasks.set(id, task);
    return task;
  },

  update: (id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>): Task | undefined => {
    const task = tasks.get(id);
    if (!task) return undefined;

    const updated: Task = {
      ...task,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    tasks.set(id, updated);
    return updated;
  },

  delete: (id: string): boolean => tasks.delete(id),

  reset: (): void => {
    tasks.clear();
    seedData();
  },
};
