import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl sm:mb-14 lg:mb-16",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="mb-3 text-xs font-medium tracking-widest text-accent uppercase sm:mb-4 sm:text-sm">
        {label}
      </p>
      <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
