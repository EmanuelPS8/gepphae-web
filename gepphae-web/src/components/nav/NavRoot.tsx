import { twMerge } from 'tailwind-merge';

interface InputRootProp {
  children: React.ReactNode;
  className?: string;
}

export function NavRoot({ children, className }: InputRootProp) {
  return <div className={twMerge('bg-[#2bfbc8]', className)}>{children}</div>;
}
