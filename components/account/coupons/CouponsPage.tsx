"use client";

import Container from "@/components/layout/Container";
import AccountSidebar from "@/components/Sidebar/AccountSidebar";

import CouponStats from "./CouponStats";
import CouponFilters from "./CouponFilters";
import CouponCard from "./CouponCard";
import EmptyCoupons from "./EmptyCoupons";
type Coupon = {
  id: number;
  code: string;
  title: string;
  description: string;
  status: "available" | "used" | "expired";
  expiry: string;
  minimumOrder: number;
  maximumDiscount: number;
};
const coupons: Coupon[] = [
  {
    id: 1,
    code: "SAVE200",
    title: "₹200 OFF",
    description: "Get ₹200 OFF on orders above ₹999.",
    status: "available",
    expiry: "30 Aug 2026",
    minimumOrder: 999,
    maximumDiscount: 200,
  },
  {
    id: 2,
    code: "SEEDS15",
    title: "15% OFF",
    description: "15% OFF on all Seeds.",
    status: "used",
    expiry: "18 Jul 2026",
    minimumOrder: 799,
    maximumDiscount: 500,
  },
];
export default function CouponsPage() {
  const hasCoupons = coupons.length > 0;

  return (
    <section className="bg-gray-50 py-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}

          <AccountSidebar />

          {/* Content */}

          <div>
            {/* Header */}

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900">
                My Coupons
              </h1>

              <p className="mt-2 text-gray-500">
                Save more on every order using your available coupons.
              </p>
            </div>

            {/* Stats */}

            <CouponStats />

            {/* Filters */}

            <div className="mt-6">
              <CouponFilters />
            </div>

            {/* Coupon List */}

            <div className="mt-8 space-y-6">
              {hasCoupons ? (
                coupons.map((coupon) => (
                  <CouponCard
                    key={coupon.id}
                    coupon={coupon}
                  />
                ))
              ) : (
                <EmptyCoupons />
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}