import Image from "next/image";

import { OrderProduct } from "@/types/orders";

interface OrderProductsProps {
  products: OrderProduct[];
}

export default function OrderProducts({
  products,
}: OrderProductsProps) {
  return (
    <div className="flex items-center">
      {products.slice(0, 1).map((product, index) => (
        <div
          key={product.id}
          className="-ml-2 first:ml-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={56}
            height={56}
            className="rounded-xl border bg-white object-cover"
          />
        </div>
      ))}

      {products.length > 1 && (
        <span className="ml-3 text-sm text-gray-500">
          +{products.length - 1} more items
        </span>
      )}
    </div>
  );
}