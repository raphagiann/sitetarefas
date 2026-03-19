import { Button } from './ui/button';
import { Plus } from 'lucide-react';

const EMPTY_IMAGE = "https://images.unsplash.com/photo-1615194787278-25ca9b7c5a16?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDR8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwd2hpdGUlMjBkZXNrJTIwemVuJTIwcGxhbnR8ZW58MHx8fHwxNzczOTM0NzAwfDA&ixlib=rb-4.1.0&q=85";

export const EmptyState = ({ onCreateTask }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4" data-testid="empty-state">
      <div className="w-48 h-48 mb-6 rounded-2xl overflow-hidden">
        <img
          src={EMPTY_IMAGE}
          alt="Nenhuma tarefa"
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-xl font-semibold tracking-tight mb-2">
        Nenhuma tarefa encontrada
      </h3>
      <p className="text-zinc-600 mb-6 text-center max-w-md">
        Comece criando sua primeira tarefa e organize seu dia com clareza.
      </p>
      <Button onClick={onCreateTask} className="gap-2" data-testid="empty-create-button">
        <Plus className="w-4 h-4" />
        Criar primeira tarefa
      </Button>
    </div>
  );
};

export default EmptyState;