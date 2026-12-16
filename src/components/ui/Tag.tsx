import { cn } from "@/lib/cn";

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("label inline-flex border border-line px-2 py-1 text-muted", className)}>
      {children}
    </span>
  );
}
