import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent", className)}>
      ClearVoiceAI
    </div>
  );
}
