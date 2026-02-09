"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type AccordionContextValue = {
  value: string | null;
  setValue: (value: string | null) => void;
  collapsible: boolean;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

const AccordionItemContext = React.createContext<{ value: string; open: boolean } | null>(null);

type AccordionProps = {
  type?: "single";
  collapsible?: boolean;
  className?: string;
  children: React.ReactNode;
};

function Accordion({ type = "single", collapsible = false, className, children }: AccordionProps) {
  const [value, setValue] = React.useState<string | null>(null);

  if (type !== "single") {
    throw new Error("Only single accordion is supported.");
  }

  return (
    <AccordionContext.Provider value={{ value, setValue, collapsible }}>
      <div className={cn("space-y-2", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

type AccordionItemProps = {
  value: string;
  className?: string;
  children: React.ReactNode;
};

function AccordionItem({ value, className, children }: AccordionItemProps) {
  const context = React.useContext(AccordionContext);
  const open = context?.value === value;

  return (
    <AccordionItemContext.Provider value={{ value, open }}>
      <div className={cn("border-b border-white/10", className)}>{children}</div>
    </AccordionItemContext.Provider>
  );
}

type AccordionTriggerProps = {
  children: React.ReactNode;
  className?: string;
};

function AccordionTrigger({ children, className }: AccordionTriggerProps) {
  const context = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);
  if (!context || !item) return null;

  return (
    <button
      className={cn(
        "flex w-full items-center justify-between py-4 text-left text-base font-semibold text-white transition hover:text-base-100",
        className
      )}
      onClick={() => {
        if (context.value === item.value) {
          context.setValue(context.collapsible ? null : item.value);
        } else {
          context.setValue(item.value);
        }
      }}
    >
      {children}
      <span className="text-base-200">+</span>
    </button>
  );
}

type AccordionContentProps = {
  children: React.ReactNode;
  className?: string;
};

function AccordionContent({ children, className }: AccordionContentProps) {
  const item = React.useContext(AccordionItemContext);
  if (!item) return null;

  return (
    <div
      className={cn(
        "overflow-hidden pb-4 text-sm text-base-200",
        item.open ? "block" : "hidden",
        className
      )}
    >
      {children}
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
