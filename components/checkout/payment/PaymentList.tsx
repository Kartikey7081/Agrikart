import { paymentMethods } from "@/data/payment-methods";
import { PaymentMethod } from "@/types/payment";

import PaymentGroup from "./PaymentGroup";

interface Props {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

export default function PaymentList({
  selected,
  onSelect,
}: Props) {
  return (
    <>
      <PaymentGroup
        title="Recommended"
        methods={paymentMethods.filter(
          (m) => m.category === "recommended"
        )}
        selectedId={selected.id}
        onSelect={onSelect}
      />

      <PaymentGroup
        title="Cards"
        methods={paymentMethods.filter(
          (m) => m.category === "cards"
        )}
        selectedId={selected.id}
        onSelect={onSelect}
      />

      <PaymentGroup
        title="Wallets"
        methods={paymentMethods.filter(
          (m) => m.category === "wallets"
        )}
        selectedId={selected.id}
        onSelect={onSelect}
      />

      <PaymentGroup
        title="Net Banking"
        methods={paymentMethods.filter(
          (m) => m.category === "bank"
        )}
        selectedId={selected.id}
        onSelect={onSelect}
      />

      <PaymentGroup
        title="Other"
        methods={paymentMethods.filter(
          (m) => m.category === "cod"
        )}
        selectedId={selected.id}
        onSelect={onSelect}
      />
    </>
  );
}