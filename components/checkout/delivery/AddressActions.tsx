"use client";

import { Pencil, Trash2 } from "lucide-react";

interface Props {
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function AddressActions({
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="mt-4 flex items-center justify-end gap-5 text-sm">
      <button
        type="button"
        onClick={onEdit}
        className="flex items-center gap-2 text-gray-600 transition hover:text-green-600"
      >
        <Pencil size={16} />
        <span>Edit</span>
      </button>

      <div className="h-4 w-px bg-gray-300" />

      <button
        type="button"
        onClick={onDelete}
        className="flex items-center gap-2 text-gray-600 transition hover:text-red-600"
      >
        <Trash2 size={16} />
        <span>Delete</span>
      </button>
    </div>
  );
}