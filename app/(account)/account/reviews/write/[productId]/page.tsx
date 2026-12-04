import ReviewForm from "@/components/account/reviews/ReviewForm";
import Container from "@/components/layout/Container";
import AccountSidebar from "@/components/Sidebar/AccountSidebar";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageProps {
  params: Promise<{
    productId: string;
  }>;
}

export default async function Page({
  params,
}: PageProps) {
  const { productId } = await params;

  // Temporary Mock Data
  // Later replace with API call

  const product = {
    id: productId,
    name: "Premium Hybrid Rice Seeds",
    brand: "AgriKart Seeds",
    image: "/images/products/rice-seeds.png",
    price: 599,
  };

  return (
    <section className="bg-gray-50 text-black py-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}

          <AccountSidebar />

          {/* Main */}

          <div>
            {/* Breadcrumb */}

            <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
              <Link
                href="/account/orders"
                className="hover:text-green-700"
              >
                My Orders
              </Link>

              <ChevronRight size={16} />

              <span className="text-green-700">
                Write Review
              </span>
            </div>

            {/* Header */}

            <div className="mb-8">
              <h1 className="text-4xl font-bold">
                Write Review
              </h1>

              <p className="mt-2 text-gray-500">
                Share your experience with other
                farmers.
              </p>
            </div>

            {/* Product */}

            <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-center">
                <div className="rounded-2xl bg-green-50 p-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>

                <div className="flex-1">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    {product.brand}
                  </span>

                  <h2 className="mt-4 text-2xl font-bold">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-3xl font-bold text-green-700">
                    ₹{product.price}
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}

            <div className="rounded-3xl border border-gray-200 bg-white p-8">
              <ReviewForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}