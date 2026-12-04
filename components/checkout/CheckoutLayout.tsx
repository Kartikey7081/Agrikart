import CheckoutHeader from "./CheckoutHeader";
import DeliverySection from "./delivery/DeliverySection";
import PromoSection from "./promo/PromoSection";
import Sidebar from "./sidebar/Sidebar";
import PaymentSection from "./payment/PaymentSection";

export default function CheckoutLayout() {
  return (
    <main className="min-h-screen text-black bg-[#FAFAFA] py-10">
      <div className="mx-auto max-w-[1180px] px-5">
        <CheckoutHeader />

        <div className="grid gap-8 lg:grid-cols-12">
          <section className="space-y-8 lg:col-span-7">
           <DeliverySection/>

            <PromoSection/>

            <PaymentSection />
          </section>

          <aside className="lg:col-span-5">
           <Sidebar/>
          </aside>
        </div>
      </div>
    </main>
  );
}