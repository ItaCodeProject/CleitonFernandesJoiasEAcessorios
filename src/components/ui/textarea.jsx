import { cn } from "@/lib/utils";

/** Campo de texto de várias linhas, com o mesmo visual do <Input>. */
function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-[86px] w-full min-w-0 rounded-lg border border-input bg-background px-3.5 py-3 text-base text-foreground shadow-[inset_0_1px_2px_rgb(0_0_0/0.06)] transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
