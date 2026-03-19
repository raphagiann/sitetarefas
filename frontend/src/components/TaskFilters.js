import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

export const TaskFilters = ({ filters, onFilterChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      <Select
        value={filters.status}
        onValueChange={(value) => onFilterChange({ ...filters, status: value === 'all' ? '' : value })}
      >
        <SelectTrigger
          data-testid="filter-status"
          className="w-[160px] bg-white"
        >
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent className="bg-white">
          <SelectItem value="all">Todos status</SelectItem>
          <SelectItem value="todo">Pendente</SelectItem>
          <SelectItem value="in_progress">Em andamento</SelectItem>
          <SelectItem value="done">Concluído</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.priority}
        onValueChange={(value) => onFilterChange({ ...filters, priority: value === 'all' ? '' : value })}
      >
        <SelectTrigger
          data-testid="filter-priority"
          className="w-[160px] bg-white"
        >
          <SelectValue placeholder="Prioridade" />
        </SelectTrigger>
        <SelectContent className="bg-white">
          <SelectItem value="all">Todas prioridades</SelectItem>
          <SelectItem value="low">Baixa</SelectItem>
          <SelectItem value="medium">Média</SelectItem>
          <SelectItem value="high">Alta</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default TaskFilters;