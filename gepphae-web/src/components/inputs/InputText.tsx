
import type { ComponentProps, ReactNode } from "react";
import { Input } from "./InputRoot";

interface InputTextProps extends ComponentProps<"input"> {
  label?: string;
  error?: string;
  icon?: ReactNode; // Optional icon (could be an element or component)
}

export function InputText({ label, error, icon, className = "", ...props }: InputTextProps) {
  return (
    <Input.Root className={className}>
      {label && <Input.Label>{label}</Input.Label>}
      
      <Input.Content>
        {icon && <Input.Icon>{icon}</Input.Icon>}
        <Input.Control {...props} />
      </Input.Content>

      {error && <Input.Error>{error}</Input.Error>}
    </Input.Root>
  );
}