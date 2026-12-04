import { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function SectionTitle({
  title,
  subtitle,
  action,
}: SectionTitleProps) {
  return (
    <div className="mb-6 flex items-start justify-between">
      <div>
        <h2 className="text-[30px] font-semibold text-[#1A1A1A]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-[15px] text-gray-500">
            {subtitle}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}