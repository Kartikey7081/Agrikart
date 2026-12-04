interface Props {
  title: string;
}

export default function PaymentHeader({
  title,
}: Props) {
  return (
    <h4 className="px-4 pt-4 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
      {title}
    </h4>
  );
}