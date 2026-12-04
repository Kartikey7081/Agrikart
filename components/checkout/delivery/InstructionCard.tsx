import { Plus } from "lucide-react";

interface Props {
  title: string;
  description: string;
}

export default function InstructionCard({
  title,
  description,
}: Props) {
  return (
    <button className="mb-3 flex w-full items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-green-500 hover:bg-gray-50">
      <div className="text-left">
        <h4 className="font-semibold">
          {title}
        </h4>

        <p className="mt-1 text-sm text-gray-500">
          {description}
        </p>
      </div>

      <Plus className="text-gray-400" />
    </button>
  );
}