interface DescriptionProps {
  description: string;
}

const Description = ({
  description,
}: DescriptionProps) => {
  return (
    <div>

      <h2 className="text-2xl font-bold text-gray-900">
        Product Description
      </h2>

      <p className="mt-6 leading-8 text-gray-600">
        {description}
      </p>

    </div>
  );
};

export default Description;