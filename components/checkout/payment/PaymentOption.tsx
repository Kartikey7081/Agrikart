import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

interface PaymentOptionProps {
  name: string;
  logo: string;
  selected: boolean;
  onClick: () => void;
}

export default function PaymentOption({
  name,
  logo,
  selected,
  onClick,
}: PaymentOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex
        w-full
        items-center
        justify-between
        rounded-xl
        px-4
        py-3
        transition-all
        hover:bg-green-50
      `}
    >
      <div className="flex items-center gap-3">
        <Image
          src={logo}
          alt={name}
          width={34}
          height={22}
        />

        <span className="font-medium">
          {name}
        </span>
      </div>

      {selected && (
        <CheckCircle2
          size={20}
          className="text-green-600"
        />
      )}
    </button>
  );
}