import { ProductSpecification } from "@/types/product";

interface ProductSpecificationsProps {
  specifications: ProductSpecification;
}

const ProductSpecifications = ({
  specifications,
}: ProductSpecificationsProps) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

      <h2 className="mb-6 text-xl font-bold text-gray-900">
        Product Specifications
      </h2>

      <div className="divide-y divide-gray-200">

        {Object.entries(specifications).map(
          ([key, value]) => (

            <div
              key={key}
              className="flex justify-between py-3"
            >

              <span className="font-normal capitalize text-gray-600">
                {key}
              </span>

              <span className="font-medium text-gray-900">
                {value}
              </span>

            </div>

          )
        )}

      </div>

    </div>
  );
};

export default ProductSpecifications;