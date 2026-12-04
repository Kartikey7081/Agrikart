import { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
}

export default function IconButton({
  icon,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition hover:bg-gray-50"
    >
      {icon}
    </button>
  );
}