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
      className="glass-panel flex flex-col items-center justify-center gap-2 rounded-xl border-dashed p-10 text-center"
    >
      <Icon
        className={variant === "error" ? "h-8 w-8 text-[color:var(--neon-pink)]" : "h-8 w-8 text-[color:var(--neon-teal)]"}
        aria-hidden
      />
      <p className="font-medium text-foreground">{title}</p>
      {description && <p className="max-w-sm text-sm text-foreground/60">{description}</p>}
    </div>
  );
}
