import { Calendar, MoreVertical, Trash2, Edit } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const STATUS_CONFIG = {
  todo: { label: 'Pendente', bg: 'bg-zinc-100', text: 'text-zinc-700', border: 'border-zinc-200' },
  in_progress: { label: 'Em andamento', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  done: { label: 'Concluído', bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
};

const PRIORITY_CONFIG = {
  low: { label: 'Baixa', color: 'text-zinc-500' },
  medium: { label: 'Média', color: 'text-blue-600' },
  high: { label: 'Alta', color: 'text-red-600' },
};

export const TaskCard = ({ task, onEdit, onDelete }) => {
  const statusConfig = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;
  const priorityConfig = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    try {
      return format(new Date(dateStr), "d 'de' MMM", { locale: ptBR });
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      className="group bg-white border border-border/50 rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all"
      data-testid={`task-card-${task.id}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg leading-tight mb-2 break-words" data-testid="task-title">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-zinc-600 line-clamp-2" data-testid="task-description">
              {task.description}
            </p>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              data-testid="task-menu-button"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white">
            <DropdownMenuItem
              onClick={() => onEdit(task)}
              data-testid="edit-task-menu-item"
              className="cursor-pointer gap-2"
            >
              <Edit className="w-4 h-4" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(task.id)}
              data-testid="delete-task-menu-item"
              className="cursor-pointer gap-2 text-red-600 focus:text-red-600"
            >
              <Trash2 className="w-4 h-4" />
              Deletar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-4">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
          data-testid="task-status"
        >
          {statusConfig.label}
        </span>
        <span
          className={`text-xs font-mono uppercase tracking-wider ${priorityConfig.color}`}
          data-testid="task-priority"
        >
          {priorityConfig.label}
        </span>
        {task.due_date && (
          <span
            className="inline-flex items-center gap-1 text-xs text-zinc-500 ml-auto"
            data-testid="task-due-date"
          >
            <Calendar className="w-3 h-3" />
            {formatDate(task.due_date)}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;