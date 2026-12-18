import { Inbox, AlertTriangle } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description?: string;
  variant?: "empty" | "error";
}

export function EmptyState({ title, description, variant = "empty" }: EmptyStateProps) {
  const Icon = variant === "error" ? AlertTriangle : Inbox;
  return (
    <div
      data-testid={variant === "error" ? "error-state" : "empty-state"}
      className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-color bg-surface-muted/50 p-10 text-center"
    >
      <Icon className="h-8 w-8 text-slate-400" aria-hidden />
      <p className="font-medium text-foreground">{title}</p>
      {description && <p className="max-w-sm text-sm text-slate-500">{description}</p>}
    </div>
  );
}
