import Hero from "@/components/contact/Hero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import GoogleMap from "@/components/contact/GoogleMap";
import ExpertBanner from "@/components/contact/ExpertBanner";


const ContactPage = () => {
  return (
    <main className="bg-gray-50">

      <Hero />

      <ContactInfo />

      <section className="py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">

          <ContactForm />

          <GoogleMap />

        </div>
      </section>

      <ExpertBanner />



    </main>
  );
};

export default ContactPage;