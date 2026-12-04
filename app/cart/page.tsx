import Breadcrumb from "@/components/cart/Breadcrumb";
import CartTable from "@/components/cart/CartTable";
import OrderSummary from "@/components/cart/OrderSummary";
import CouponBox from "@/components/cart/CouponBox";
import ExpertBanner from "@/components/contact/ExpertBanner";
import RelatedProducts from "@/components/product/RelatedProducts";
import {
  popularSeeds,
} from "@/data/products";


const CartPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">

      <Breadcrumb />

      <section className="py-10">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-3">

          {/* Left */}

          <div className="lg:col-span-2 space-y-6">

            <CartTable />

            <CouponBox />

          </div>

          {/* Right */}

          <OrderSummary />

        </div>

      </section>

 {/* Related Products */}

      <section className="mx-auto mt-20 max-w-7xl px-6">

        <RelatedProducts
          products={popularSeeds}
        />

      </section>
      <ExpertBanner />



    </main>
  );
};

export default CartPage;