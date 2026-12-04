import { PaymentMethod } from "@/types/payment";
import PaymentHeader from "./PaymentHeader";
import PaymentOption from "./PaymentOption";

interface Props {
  title: string;
  methods: PaymentMethod[];
  selectedId: string;
  onSelect: (method: PaymentMethod) => void;
}

export default function PaymentGroup({
  title,
  methods,
  selectedId,
  onSelect,
}: Props) {
  if (!methods.length) return null;

  return (
    <>
      <PaymentHeader title={title} />

      {methods.map((method) => (
        <PaymentOption
          key={method.id}
          name={method.name}
          logo={method.logo}
          selected={selectedId === method.id}
          onClick={() => onSelect(method)}
        />
      ))}
    </>
  );
}