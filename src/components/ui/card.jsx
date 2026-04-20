import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Card = forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-3xl border shadow-sm",
        "bg-[var(--card)] border-[var(--card-border)] text-[var(--card-text)]",
        className
      )}
      {...props}
    />
  );
});

Card.displayName = "Card";

export const CardHeader = ({ className, ...props }) => {
  return <div className={cn("space-y-2 p-6", className)} {...props} />;
};

export const CardTitle = forwardRef(({ className, ...props }, ref) => {
  return (
    <h2
      ref={ref}
      className={cn(
        "text-lg font-semibold tracking-tight",
        "text-[var(--card-text)]", className
    )}
      {...props}
    />
  );
});

CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn(
        "text-sm opacity-70",
        "text-[var(--card-text)]", className
    )}
      {...props}
    />
  );
});

CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef(({ className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  );
});

CardContent.displayName = "CardContent";