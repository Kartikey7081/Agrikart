"use client";

import OrderHeader from "./OrderHeader";
import OrderTimeline from "./OrderTimeline";
import OrderedProducts from "./OrderedProducts";
import DeliveryAddress from "./DeliveryAddress";
import PaymentInformation from "./PaymentInformation";
import PriceSummary from "./PriceSummary";
import InvoiceCard from "./InvoiceCard";
import NeedHelp from "./NeedHelp";
import OrderActions from "./OrderActions";

export default function OrderDetailsPage({ orderId,}: { orderId: string;}) {

  return (
    <section className="bg-gray-50 text-black py-8">
      <div className="mx-auto max-w-6xl px-4">

        <OrderHeader orderId={orderId} />
      
        <div className="mt-8 space-y-6">

          <OrderTimeline />

          <OrderedProducts />

          <div className="grid gap-6 lg:grid-cols-2">

            <DeliveryAddress />

            <PaymentInformation />

          </div>

          <PriceSummary />
          <OrderActions status="Delivered" />

          <InvoiceCard />

          <NeedHelp />

        </div>
      </div>
    </section>
  );
}