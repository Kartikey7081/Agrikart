import OrderDetailsPage from "@/components/account/order-details/OrderDetailsPage";

interface PageProps {
  params: {
    orderId: string;
  };
}

export default async function Page({ params }: PageProps) {
   const { orderId } = await params;


  return (
    <OrderDetailsPage
      orderId={orderId}
    />
  );
}