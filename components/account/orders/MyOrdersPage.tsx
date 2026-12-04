"use client";

import AccountSidebar from "@/components/Sidebar/AccountSidebar";
import OrdersHeader from "./OrdersHeader";
import OrdersTabs from "./OrdersTabs";
import OrdersSearch from "./OrdersSearch";
import OrdersList from "./OrdersList";

export default function MyOrdersPage() {
  return (
    <section className="bg-gray-50 text-black py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <span>/</span>

          <span>My Account</span>
          <span>/</span>

          <span className="font-medium text-gray-900">
            My Orders
          </span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <AccountSidebar />

          {/* Content */}
          <div>
            <OrdersHeader />

            <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <OrdersTabs />
              <OrdersSearch />

            </div>

            <div className="mt-8">
              <OrdersList />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}