import {
  forwardRef,
  TextareaHTMLAttributes,
} from "react";

import clsx from "clsx";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaProps
>(({ label, error, className, ...props }, ref) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        rows={4}
        className={clsx(
          "w-full rounded-xl border border-gray-300 p-4 text-sm outline-none transition-all",
          "focus:border-green-600 focus:ring-2 focus:ring-green-100",
          error && "border-red-500",
          className
        )}
        {...props}
      />

      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = "Textarea";

export default Textarea;