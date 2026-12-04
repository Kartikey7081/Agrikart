import { LucideIcon } from "lucide-react";

interface ContactCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  value2?: string;
}

const ContactCard = ({
  icon: Icon,
  title,
  value,
  value2,
}: ContactCardProps) => {
  return (
    <div className="flex items-center gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Icon */}

      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-700">

        <Icon
          size={24}
          className="text-white"
        />

      </div>

      {/* Content */}

      <div>

        <h3 className="text-lg font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          {value}
        </p>

        {value2 && (
          <p className="text-sm leading-6 text-gray-600">
            {value2}
          </p>
        )}

      </div>

    </div>
  );
};

export default ContactCard;