interface PriceRowProps {
  title: string;
  value: string;
  highlight?: boolean;
  valueClassName?: string;
  titleClassName?: string;
}

export default function PriceRow({
  title,
  value,
  highlight = false,
  valueClassName = "",
  titleClassName = "",
}: PriceRowProps) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={
          highlight
            ? `font-semibold ${titleClassName}`
            : `text-gray-600 ${titleClassName}`
        }
      >
        {title}
      </span>

      <span
        className={
          highlight
            ? `text-xl font-bold ${valueClassName}`
            : `font-medium ${valueClassName}`
        }
      >
        {value}
      </span>
    </div>
  );
}