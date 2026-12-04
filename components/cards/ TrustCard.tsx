import { Trust } from "@/types/trust";

interface TrustCardProps {
  item: Trust;
}

const TrustCard = ({ item }: TrustCardProps) => {
  const Icon = item.icon;

  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 transition duration-300 hover:shadow-lg">
      <div className="rounded-full bg-green-100 p-3">
        <Icon
          size={28}
          className="text-green-700"
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900">
          {item.title}
        </h3>

        <p className="text-sm text-gray-500">
          {item.description}
        </p>
      </div>
    </div>
  );
};

export default TrustCard;