import LoginCard from "./LoginCard";
import CartSummary from "./CartSummary";
import CheckoutSummary from "./CheckoutSummary";
import CheckoutButton from "./CheckoutButton";

export default function Sidebar() {
  return (
    <div className="sticky top-6 space-y-6">
      <LoginCard />

      <CartSummary />

      <CheckoutSummary />

      <CheckoutButton />
    </div>
  );
}