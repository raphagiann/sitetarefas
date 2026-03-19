import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { LogOut, Plus } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';
import TaskCard from '../components/TaskCard';
import TaskDialog from '../components/TaskDialog';
import TaskFilters from '../components/TaskFilters';
import EmptyState from '../components/EmptyState';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '' });

  const fetchTasks = async () => {
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      
      const response = await api.get('/tasks', { params });
      setTasks(response.data);
    } catch (error) {
      toast.error('Erro ao carregar tarefas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const handleCreateTask = () => {
    setEditingTask(null);
    setDialogOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter(t => t.id !== taskId));
      toast.success('Tarefa deletada');
    } catch (error) {
      toast.error('Erro ao deletar tarefa');
    }
  };

  const handleTaskSaved = () => {
    fetchTasks();
    setDialogOpen(false);
    setEditingTask(null);
  };

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] bg-noise">
      <header className="border-b border-border/40 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight" data-testid="dashboard-title">
                ZenTask
              </h1>
              <p className="text-sm text-zinc-600 mt-1">Olá, {user?.name}</p>
            </div>
            <Button
              variant="outline"
              onClick={logout}
              data-testid="logout-button"
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Pendente" value={stats.todo} color="text-zinc-500" />
          <StatCard label="Em andamento" value={stats.in_progress} color="text-blue-600" />
          <StatCard label="Concluído" value={stats.done} color="text-green-600" />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <h2 className="text-xl font-semibold tracking-tight">Suas Tarefas</h2>
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <TaskFilters filters={filters} onFilterChange={setFilters} />
            <Button
              onClick={handleCreateTask}
              data-testid="create-task-button"
              className="gap-2 flex-1 sm:flex-initial"
            >
              <Plus className="w-4 h-4" />
              Nova Tarefa
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-zinc-500">Carregando...</div>
        ) : tasks.length === 0 ? (
          <EmptyState onCreateTask={handleCreateTask} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="tasks-list">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </main>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        onSaved={handleTaskSaved}
      />
    </div>
  );
}

const StatCard = ({ label, value, color = 'text-zinc-900' }) => (
  <div className="bg-white border border-border/40 rounded-xl p-6 shadow-sm">
    <p className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">
      {label}
    </p>
    <p className={`text-3xl font-bold tracking-tight ${color}`}>{value}</p>
  </div>
);