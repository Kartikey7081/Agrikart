interface ProductHeaderProps {
  category: string;
  name: string;
  subtitle: string;
}

const ProductHeader = ({
  category,
  name,
  subtitle,
}: ProductHeaderProps) => {
  return (
    <div className="space-y-3">

      <span className="inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-bold uppercase tracking-[2px] text-green-700">
        {category}
      </span>

      <h1 className="text-3xl font-extrabold leading-tight text-gray-900">
        {name}
      </h1>

      <p className=" font-medium text-gray-600">
        {subtitle}
      </p>

    </div>
  );
};

export default ProductHeader;