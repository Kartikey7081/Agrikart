import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: ButtonVariant;
}

export default function Button({
  loading,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "flex h-12 items-center gap-2 justify-center rounded-full px-8 font-semibold transition disabled:opacity-50",

        {
          "bg-[#5F199B] text-white hover:opacity-90":
            variant === "primary",

          "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50":
            variant === "outline",

          "bg-transparent text-gray-700 hover:bg-gray-100":
            variant === "ghost",
        },

        className
      )}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}