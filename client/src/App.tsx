import { useState, useEffect } from 'react';
import { Task } from './types';
import { api } from './api';
import { Header } from './components/Header';
import { TaskCard } from './components/TaskCard';
import { TaskForm } from './components/TaskForm';
import { TechStack } from './components/TechStack';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.getTasks();
      if (response.success && response.data) {
        setTasks(response.data);
      } else {
        setError(response.error || 'Failed to fetch tasks');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (data: { title: string; description: string; priority: Task['priority'] }) => {
    const response = await api.createTask(data);
    if (response.success && response.data) {
      setTasks((prev) => [...prev, response.data!]);
    }
  };

  const handleStatusChange = async (id: string, status: Task['status']) => {
    const response = await api.updateTask(id, { status });
    if (response.success && response.data) {
      setTasks((prev) => prev.map((t) => (t.id === id ? response.data! : t)));
    }
  };

  const handleDelete = async (id: string) => {
    const response = await api.deleteTask(id);
    if (response.success) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const handleReset = async () => {
    const response = await api.resetTasks();
    if (response.success && response.data) {
      setTasks(response.data);
    }
  };

  const tasksByStatus = {
    pending: tasks.filter((t) => t.status === 'pending'),
    'in-progress': tasks.filter((t) => t.status === 'in-progress'),
    completed: tasks.filter((t) => t.status === 'completed'),
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onReset={handleReset} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <TaskForm onSubmit={handleCreateTask} />
            <TechStack />
          </div>

          {/* Task Board */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12 text-gray-500">Loading tasks...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Pending Column */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-slate-500"></span>
                    Pending ({tasksByStatus.pending.length})
                  </h2>
                  <div className="space-y-4">
                    {tasksByStatus.pending.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onStatusChange={handleStatusChange}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </div>

                {/* In Progress Column */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                    In Progress ({tasksByStatus['in-progress'].length})
                  </h2>
                  <div className="space-y-4">
                    {tasksByStatus['in-progress'].map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onStatusChange={handleStatusChange}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </div>

                {/* Completed Column */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                    Completed ({tasksByStatus.completed.length})
                  </h2>
                  <div className="space-y-4">
                    {tasksByStatus.completed.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onStatusChange={handleStatusChange}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Portfolio demo by Joshua Jenks. Data resets on server restart.
          </p>
          <p className="mt-2 flex justify-center gap-4">
            <a
              href="https://portfolio.redshadegames.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Full Portfolio
            </a>
            <a
              href="https://github.com/redshadegames/mern-demo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              View Source
            </a>
            <a
              href="https://www.linkedin.com/in/joshua-j-762910266/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              LinkedIn
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
