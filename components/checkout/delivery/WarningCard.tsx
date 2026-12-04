import { TriangleAlert } from "lucide-react";

export default function WarningCard() {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-yellow-50 p-4">
      <TriangleAlert
        size={18}
        className="text-yellow-600"
      />

      <p className="text-sm text-yellow-700">
        We could not determine your exact
        location. Please verify your address.
      </p>
    </div>
  );
}