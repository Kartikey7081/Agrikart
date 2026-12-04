import ContactCard from "./ContactCard";
import { contactInfo } from "@/data/contact";

const ContactInfo = () => {
  return (
    <section className="bg-white py-10">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {contactInfo.map((item) => (

            <ContactCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              value={item.value}
              value2={item.value2}
            />

          ))}

        </div>

      </div>

    </section>
  );
};

export default ContactInfo;