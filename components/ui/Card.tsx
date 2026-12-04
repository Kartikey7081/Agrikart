import { ReactNode, HTMLAttributes } from "react";
import clsx from "clsx";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={clsx(
        "rounded-3xl border border-[#ECECEC] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}