import Container from "../common/Container";
import TrustCard from "../cards/ TrustCard";

import { trustItems } from "@/data/trust";

const TrustStrip = () => {
  return (
    <section className="py-8 bg-[#f8faf7]">
      <Container>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {trustItems.map((item) => (
            <TrustCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TrustStrip;