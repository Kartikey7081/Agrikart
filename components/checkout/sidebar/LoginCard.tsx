import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function LoginCard() {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-bold">
        Unlock Faster Checkout
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        Login to save addresses, track
        orders and earn rewards.
      </p>

      <Button className="mt-5 w-full rounded-xl">
        Login
      </Button>
    </Card>
  );
}