"use client";

import Container from "@/components/layout/Container";
import AccountSidebar from "@/components/Sidebar/AccountSidebar";
import ReviewStats from "./ReviewStats";
import ReviewFilters from "./ReviewFilters";
import ReviewCard from "./ReviewCard";
import EmptyReviews from "./EmptyReviews";

const reviews = [
  {
    id: 1,
    productId: 101,
    productName: "Premium Hybrid Rice Seeds",
    productImage: "/images/products/rice-seeds.png",
    rating: 5,
    title: "Excellent Product",
    comment:
      "High quality seeds with excellent germination. Highly recommended for farmers.",
    date: "22 Jul 2026",
  },
  {
    id: 2,
    productId: 102,
    productName: "Organic Tomato Seeds",
    productImage: "/images/products/tomato-seeds.png",
    rating: 4,
    title: "Good Packaging",
    comment:
      "Packaging was very good and delivery was quick.",
    date: "18 Jul 2026",
  },
];

export default function ReviewsPage() {
  const hasReviews = reviews.length > 0;

  return (
    <section className="bg-gray-50 text-black py-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}

          <AccountSidebar />

          {/* Main Content */}

          <div>
            {/* Header */}

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900">
                My Reviews
              </h1>

              <p className="mt-2 text-gray-500">
                Manage all the reviews you have written for purchased products.
              </p>
            </div>

            {/* Stats */}

            <ReviewStats />

            {/* Filters */}

            <div className="mt-6">
              <ReviewFilters />
            </div>

            {/* Reviews */}

            <div className="mt-8 space-y-6">
              {hasReviews ? (
                reviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                  />
                ))
              ) : (
                <EmptyReviews />
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}