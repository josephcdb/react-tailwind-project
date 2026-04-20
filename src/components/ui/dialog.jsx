import {
  cloneElement,
  createContext,
  forwardRef,
  useContext,
  useMemo,
} from "react";
import { cn } from "@/lib/utils";

const DialogContext = createContext(null);

function useDialogContext() {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("Dialog components must be wrapped in <Dialog>");
  }
  return context;
}

export function Dialog({ open, onOpenChange, children }) {
  const titleId = useMemo(
    () => `dialog-title-${Math.random().toString(36).slice(2, 11)}`,
    []
  );
  const descriptionId = useMemo(
    () => `dialog-description-${Math.random().toString(36).slice(2, 11)}`,
    []
  );

  return (
    <DialogContext.Provider
      value={{ open, onOpenChange, titleId, descriptionId }}
    >
      {children}
    </DialogContext.Provider>
  );
}

export const DialogTrigger = forwardRef(({ children }, ref) => {
  const { onOpenChange } = useDialogContext();

  return cloneElement(children, {
    ref,
    onClick(event) {
      onOpenChange(true);
      if (children.props.onClick) {
        children.props.onClick(event);
      }
    },
  });
});

DialogTrigger.displayName = "DialogTrigger";

export const DialogContent = forwardRef(
  ({ children, className, ...props }, ref) => {
    const { open, onOpenChange, titleId, descriptionId } = useDialogContext();

    if (!open) {
      return null;
    }

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
          onClick={() => onOpenChange(false)}
        />
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className={cn(
            "relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    );
  }
);

DialogContent.displayName = "DialogContent";

export const DialogHeader = ({ className, ...props }) => {
  return <div className={cn("space-y-2 text-left", className)} {...props} />;
};

export const DialogTitle = forwardRef(({ className, ...props }, ref) => {
  return (
    <h2
      ref={ref}
      className={cn("text-lg font-semibold", className)}
      {...props}
    />
  );
});

DialogTitle.displayName = "DialogTitle";

export const DialogDescription = forwardRef(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn("text-sm text-slate-600", className)}
      {...props}
    />
  );
});

DialogDescription.displayName = "DialogDescription";

export const DialogFooter = ({ className, ...props }) => {
  return (
    <div className={cn("flex flex-col items-end gap-2 pt-6 sm:flex-row sm:justify-end", className)} {...props} />
  );
};

export const DialogClose = forwardRef(({ asChild, children, ...props }, ref) => {
  const { onOpenChange } = useDialogContext();

  if (asChild) {
    return cloneElement(children, {
      ref,
      onClick(event) {
        onOpenChange(false);
        if (children.props.onClick) {
          children.props.onClick(event);
        }
      },
      ...props,
    });
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpenChange(false)}
      {...props}
    />
  );
});

DialogClose.displayName = "DialogClose";
