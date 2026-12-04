import { Truck } from "lucide-react";
interface Props {

  hasAddress: boolean;
  onAction: () => void;
}
export default function DeliveryHeader({

  hasAddress,
  onAction,
}: Props) {

  return (
    <div className="flex items-start justify-between">
      <div className="flex gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
          <Truck size={22} />
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            Delivery
          </h2>

          <p className="mt-1 text-gray-500">
            Now • Arrives Today • 30–45 mins
          </p>
        </div>
      </div>

      <button  onClick={onAction}
      className="rounded-full border px-5 py-2 text-sm font-medium transition hover:bg-gray-100">
       {hasAddress ? "Edit" : "Add"}
      </button>
    </div>
  );
}