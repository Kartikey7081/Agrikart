import Container from "@/components/layout/Container";

import OrderProgress from "@/components/order/OrderProgress";
import OrderSuccessHero from "@/components/order/OrderSuccessHero";
import OrderDetails from "@/components/order/OrderDetails";
import DeliveryAddress from "@/components/order/DeliveryAddress";
import PaymentInfo from "@/components/order/PaymentInfo";
import NextSteps from "@/components/order/NextSteps";
import OrderActions from "@/components/order/OrderActions";

import { Order } from "@/types/order";

interface OrderPageProps {
  params: Promise<{
    orderId: string;
  }>;
}

export default async function OrderPage({
  params,
}: OrderPageProps) {
  const { orderId } = await params;

  // TODO: Replace with API call
  const order: Order = {
    id: orderId,

    createdAt: "24 July 2026 • 10:30 AM",

    paymentMethod: "UPI",

    paymentStatus: "Paid",

    items: [
      {
        id: 1,
        name: "Premium Hybrid Tomato Seeds",
        image: "/images/products/tomato-seeds.png",
        packSize: "500 g",
        quantity: 2,
        price: 799,
      },
      {
        id: 2,
        name: "Organic Wheat Seeds",
        image: "/images/products/wheat-seeds.png",
        packSize: "1 kg",
        quantity: 1,
        price: 499,
      },
    ],

    address: {
      fullName: "Kartikeya Mishra",
      phone: "+91 9876543210",
      address: "123 Green Valley",
      city: "Kanpur",
      state: "Uttar Pradesh",
      pincode: "208001",
    },

    summary: {
      subtotal: 2097,
      shipping: 0,
      platformFee: 5,
      gst: 105,
      savings: 200,
      grandTotal: 2202,
    },
  };

  return (
    <main className="bg-gray-50 text-black py-10">
      <Container>
        <OrderProgress currentStep={4} />

        <OrderSuccessHero
          orderId={order.id}
          orderDate={order.createdAt}
        />

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          {/* Left */}
          <div className="space-y-8">
            <OrderDetails order={order} />
          </div>

          {/* Right */}
          <div className="space-y-4">
            <DeliveryAddress
              address={order.address}
            />

            <PaymentInfo
              paymentMethod={order.paymentMethod}
              paymentStatus={order.paymentStatus}
            />

            <NextSteps />
          </div>
        </div>

        <div className="mt-10">
          <OrderActions />
        </div>
      </Container>
    </main>
  );
}