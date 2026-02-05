
import type { ComponentProps, ReactNode } from "react";

interface InputRootProps extends ComponentProps<"div"> {
  children: ReactNode;
  className?: string; // Explicitly adding for clarity, though ComponentProps includes it
}

function InputRoot({ children, className = "", ...props }: InputRootProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`} {...props}>
      {children}
    </div>
  );
}

interface InputLabelProps extends ComponentProps<"label"> {
  children: ReactNode;
}

function InputLabel({ children, className = "", ...props }: InputLabelProps) {
  return (
    <label className={`text-sm font-medium text-zinc-700 dark:text-zinc-300 ${className}`} {...props}>
      {children}
    </label>
  );
}

interface InputContentProps extends ComponentProps<"div"> {
  children: ReactNode;
}

function InputContent({ children, className = "", ...props }: InputContentProps) {
  return (
    <div
      className={`
        flex items-center gap-2 px-3 py-2.5 rounded-lg border border-zinc-300 bg-white
        focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20
        dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100
        transition-all duration-200 ease-in-out
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

interface InputIconProps extends ComponentProps<"span"> {
  children: ReactNode;
}

function InputIcon({ children, className = "", ...props }: InputIconProps) {
  return (
    <span className={`text-zinc-500 flex items-center justify-center ${className}`} {...props}>
      {children}
    </span>
  );
}

interface InputControlProps extends ComponentProps<"input"> {}

function InputControl({ className = "", ...props }: InputControlProps) {
  return (
    <input
      className={`
        flex-1 bg-transparent border-0 outline-none p-0
        placeholder:text-zinc-400 text-zinc-900 dark:text-zinc-100
        min-w-0
        ${className}
      `}
      {...props}
    />
  );
}

interface InputErrorProps extends ComponentProps<"span"> {
  children: ReactNode;
}

function InputError({ children, className = "", ...props }: InputErrorProps) {
  return (
    <span className={`text-xs text-red-500 font-medium mt-0.5 ${className}`} {...props}>
      {children}
    </span>
  );
}

// Exporting as a Composition Object
export const Input = {
  Root: InputRoot,
  Label: InputLabel,
  Content: InputContent,
  Icon: InputIcon,
  Control: InputControl,
  Error: InputError,
};