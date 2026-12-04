import { FooterData } from "@/types/footer";

export const footerData: FooterData = {
  description:
    "AgriKart is India's trusted agriculture marketplace providing premium seeds, fertilizers, pesticides, and farming solutions for modern farmers.",

  address:
    "Kanpur, Uttar Pradesh, India",

  phone:
    "+91 98765 43210",

  email:
    "support@agrikart.com",

  sections: [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Categories",
      links: [
        { label: "Seeds", href: "/category/seeds" },
        { label: "Fertilizers", href: "/category/fertilizers" },
        { label: "Pesticides", href: "/category/pesticides" },
        { label: "Organic Farming", href: "/category/organic" },
      ],
    },
    {
      title: "Customer Support",
      links: [
        { label: "FAQ", href: "/faq" },
        { label: "Shipping", href: "/shipping" },
        { label: "Returns", href: "/returns" },
        { label: "Track Order", href: "/track-order" },
      ],
    },
  ],
};