"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

type DialogProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
};

function Dialog({ open, defaultOpen = false, onOpenChange, children }: DialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isControlled = open !== undefined;
  const value = isControlled ? open : internalOpen;

  const setOpen = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <DialogContext.Provider value={{ open: value, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

type DialogTriggerProps = {
  asChild?: boolean;
  children: React.ReactElement;
};

function DialogTrigger({ asChild = false, children }: DialogTriggerProps) {
  const context = React.useContext(DialogContext);
  if (!context) return null;

  const triggerProps = {
    onClick: () => context.setOpen(true)
  };

  if (asChild) {
    return React.cloneElement(children, {
      ...triggerProps,
      className: cn(children.props.className)
    });
  }

  return (
    <button className="" {...triggerProps}>
      {children}
    </button>
  );
}

function DialogOverlay({ className }: { className?: string }) {
  return (
    <div className={cn("fixed inset-0 z-50 bg-black/70 backdrop-blur-sm", className)} />
  );
}

type DialogContentProps = {
  className?: string;
  children: React.ReactNode;
};

function DialogContent({ className, children }: DialogContentProps) {
  const context = React.useContext(DialogContext);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!context?.open || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0"
        onClick={() => context.setOpen(false)}
        aria-hidden="true"
      >
        <DialogOverlay />
      </div>
      <div
        className={cn(
          "relative z-50 w-full max-w-xl rounded-3xl border border-white/10 bg-base-800 p-6 shadow-soft",
          className
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mb-4 space-y-1", className)} {...props} />
);

const DialogTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h2 className={cn("text-xl font-semibold text-white", className)} {...props} />
);

const DialogDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-sm text-base-200", className)} {...props} />
);

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogOverlay,
  DialogHeader,
  DialogTitle,
  DialogDescription
};
