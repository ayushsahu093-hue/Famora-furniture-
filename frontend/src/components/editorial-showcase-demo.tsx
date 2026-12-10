import {
  EditorialColumnShowcase,
  type EditorialColumnShowcaseProps,
} from '@/components/ui/editorial-column-showcase';
import { cn } from '@/lib/utils';

export function Demo({ className, ...props }: EditorialColumnShowcaseProps) {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <EditorialColumnShowcase
        {...props}
        className={cn('rounded-sm border border-zinc-200 dark:border-zinc-800', className)}
      />
    </div>
  );
}
