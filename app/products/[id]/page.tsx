import { notFound } from "next/navigation";

import Breadcrumb from "@/components/product/Breadcrumb";
import TrustBadges from "@/components/product/TrustBadges";
import ProductSpecifications from "@/components/product/ProductSpecifications";
import RelatedProducts from "@/components/product/RelatedProducts";
import Newsletters from "@/components/product/Newsletters";

import ProductGallery from "@/components/product/gallery/ProductGallery";

import ProductHeader from "@/components/product/info/ProductHeader";
import Rating from "@/components/product/info/Rating";
import Price from "@/components/product/info/Price";
import FeatureChips from "@/components/product/info/FeatureChips";
import PackSize from "@/components/product/info/PackSize";
import Quantity from "@/components/product/info/Quantity";
import ProductActions from "@/components/product/info/ProductActions";
import Delivery from "@/components/product/info/Delivery";

import ProductTabs from "@/components/product/tabs/ProductTabs";


import {
  getProductById,
} from "@/data/productDetails";

import {
  popularSeeds,
} from "@/data/products";

interface PageProps {
  params: Promise<{
    id: string;
    
  }>;
}

export default async function ProductDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  const product = getProductById(Number(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Breadcrumb */}

      <div className="mx-auto max-w-7xl px-3 pt-4">

        <Breadcrumb
          category={product.category}
          subCategory={product.subCategory}
          productName={product.name}
        />

      </div>

      {/* Product Top Section */}

      <section className="mx-auto max-w-7xl px-3 py-4">

        <div className="grid grid-cols-1 gap-10 xl:grid-cols-2">

          {/* Left */}

          <ProductGallery
            images={product.images}
            productName={product.name}
          />

          {/* Right */}

          <div>

            <ProductHeader
              category={product.category}
              name={product.name}
              subtitle={product.subtitle}
            />

            <Rating
              rating={product.rating}
              reviews={product.reviews.length}
              stock={product.inStock}
            />

            <Price
              price={product.price}
              originalPrice={product.originalPrice}
            />

            <p className="mt-3 leading-8 text-gray-600">
              {product.shortDescription}
            </p>

            <FeatureChips
              features={product.features}
            />

            <PackSize
              sizes={product.packSizes}
            />

            <Quantity />

            <ProductActions
  product={{
    id: product.id,
    name: product.name,
    brand: product.brand,
    image: product.images[0],
    href: `/products/${product.id}`,
    price: product.price,
  }}
/>

            <Delivery />

          </div>

        </div>

      </section>

      {/* Trust Badges */}

      <section className="mx-auto max-w-7xl px-6">

        <TrustBadges />

      </section>

      {/* Description + Specifications */}

      <section className="mx-auto  max-w-7xl px-6">

        <div className="grid gap-8 lg:grid-cols-4">

          <div className="lg:col-span-2">

            <ProductTabs
              description={product.description}
              howToUse={product.howToUse}
              reviews={product.reviews}
            />

          </div>

          <div className="lg:col-span-2">

            <ProductSpecifications
              specifications={product.specifications}
            />

          </div>

        </div>

      </section>

      {/* Related Products */}

      <section className="mx-auto mt-20 max-w-7xl px-6">

        <RelatedProducts
          products={popularSeeds}
        />

      </section>

      {/* Newsletter */}

      <section className="mt-20">

        <Newsletters />

      </section>


    </main>
  );
}

