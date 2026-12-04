import Hero from "@/components/about/Hero";
import AboutCompany from "@/components/about/AboutCompany";

import WhyChooseUs from "@/components/about/WhyChooseUs";
import ProductCategories from "@/components/about/ProductCategories";

import Stats from "@/components/about/Stats";
import CTA from "@/components/about/CTA";

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">

      <Hero />

      <AboutCompany />


      <WhyChooseUs />

      <ProductCategories />



      <Stats />

      <CTA />

    </main>
  );
};

export default AboutPage;