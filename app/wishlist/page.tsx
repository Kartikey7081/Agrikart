import Breadcrumb from "@/components/wishlist/Breadcrumb";
import WishlistTable from "@/components/wishlist/WishlistTable";
import WishlistSummary from "@/components/wishlist/WishlistSummary";
import ContinueShopping from "@/components/wishlist/ContinueShopping";
// import AccountSidebar from "@/components/Sidebar/AccountSidebar";


const WishlistPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">

       {/* <div className="grid gap-8 lg:grid-cols-[280px_1fr]"> */}
          {/* Sidebar */}
          {/* <AccountSidebar /> */}
        {/* <div> */}
       {/* Breadcrumb */}

      <Breadcrumb />

       {/* Wishlist */}

      <section className="py-12">

        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 lg:grid-cols-12">

          {/* Left */}

          <div className="min-w-0 lg:col-span-9">

            <WishlistTable />

          </div>

          {/* Right */}

          <div className="min-w-0 lg:col-span-3">

            <WishlistSummary />

          </div>

        </div>

      </section>

      {/* Continue Shopping */}

      <ContinueShopping />
      {/* </div> */}
     {/* </div> */}
    </main>
  );
};

export default WishlistPage;