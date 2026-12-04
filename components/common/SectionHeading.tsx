interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

const SectionHeading = ({
  title,
  subtitle,
}: SectionHeadingProps) => {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-gray-900">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2 text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;