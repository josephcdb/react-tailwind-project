import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  default:
    "inline-flex items-center justify-center rounded-md bg-blue-600 text-white px-4 py-2 text-sm font-medium transition-colors dark:bg-blue-500 dark:hover:bg-red-600",

  outline:
    "inline-flex items-center justify-center rounded-md border border-slate-300 bg-white text-slate-900 px-4 py-2 text-sm font-medium transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800",

  destructive:
    "inline-flex items-center justify-center rounded-md bg-red-600 text-white px-4 py-2 text-sm font-medium transition-colors dark:bg-red-500 dark:hover:bg-blue-600",
};

export const Button = forwardRef(
  ({ className, variant = "default", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants[variant], className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";