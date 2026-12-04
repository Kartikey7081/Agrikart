import clsx from "clsx";

interface PriceRowProps {
  label: string;
  value: string | number;
  isDiscount?: boolean;
  isTotal?: boolean;
  className?: string;
}

export default function PriceRow({
  label,
  value,
  isDiscount = false,
  isTotal = false,
  className,
}: PriceRowProps) {
  return (
    <div
      className={clsx(
        "flex items-center justify-between",
        isTotal && "mt-4 border-t pt-4",
        className
      )}
    >
      <span
        className={clsx(
          isTotal
            ? "text-lg font-semibold text-gray-900"
            : "text-sm text-gray-600"
        )}
      >
        {label}
      </span>

      <span
        className={clsx(
          isTotal
            ? "text-xl font-bold text-gray-900"
            : "text-sm font-medium",
          isDiscount
            ? "text-green-600"
            : "text-gray-900"
        )}
      >
        {value}
      </span>
    </div>
  );
}