import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CheckoutHeader() {
  return (
    <header className="mb-10 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link
          href="/cart"
          className="rounded-full p-2 transition hover:bg-gray-100"
        >
          <ArrowLeft size={28} />
        </Link>

        <div>
          <h1 className="text-4xl font-bold text-[#1F2937]">
            Checkout
          </h1>

          <p className="mt-2 text-gray-500">
            Complete your order securely.
          </p>
        </div>
      </div>
    </header>
  );
}