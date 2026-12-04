import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function PaymentLogos() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Image
          src="/images/payment/visa.png"
          alt="Visa"
          width={46}
          height={30}
        />

        <Image
          src="/images/payment/mastercard.png"
          alt="Mastercard"
          width={46}
          height={30}
        />

        <Image
          src="/images/payment/rupay.png"
          alt="RuPay"
          width={46}
          height={30}
        />

        <Image
          src="/images/payment/apple-pay.png"
          alt="Apple Pay"
          width={46}
          height={30}
        />

        <div className="rounded-full bg-gray-100 px-3 py-2 text-sm font-semibold">
          +20
        </div>
      </div>

      <ChevronRight className="text-gray-400" />
    </div>
  );
}