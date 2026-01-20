import { Feather } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="bg-primary p-2 rounded-md">
        <Feather className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="font-headline text-xl font-bold tracking-tight">
        Inkwell
      </span>
    </div>
  );
}
