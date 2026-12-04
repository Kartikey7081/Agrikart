interface Props {
  feature: {
    title: string;
    description: string;
    icon: React.ElementType;
  };
}

const FeatureCard = ({ feature }: Props) => {
  const Icon = feature.icon;

  return (
    <div className="group rounded-3xl border border-gray-200 bg-white p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-green-600 hover:shadow-xl">

      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 transition group-hover:bg-green-600">

        <Icon
          size={36}
          className="text-green-700 group-hover:text-white"
        />

      </div>

      <h3 className="text-xl font-bold text-gray-900">
        {feature.title}
      </h3>

      <p className="mt-3 text-gray-500">
        {feature.description}
      </p>

    </div>
  );
};

export default FeatureCard;