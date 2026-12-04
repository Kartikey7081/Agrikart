import {
  Mail,
  MapPin,
  Phone,
  Clock,

} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

export const contactInfo = [
  {
    id: 1,
    title: "Our Address",
    value: "123, Green Street, Agriculture Market,",
    value2: "New Delhi - 110001, India",
    icon: MapPin,
  },
  {
    id: 2,
    title: "Phone Number",
    value: "1800 123 4567",
    value2: "(Mon - Sat : 9:00 AM - 6:00 PM)",
    icon: Phone,
  },
  {
    id: 3,
    title: "Email Address",
    value: "support@agrikart.com",
    value2: "info@agrikart.com",
    icon: Mail,
  },
  {
    id: 4,
    title: "Working Hours",
    value: "Monday - Saturday",
    value2: "9:00 AM - 6:00 PM",
    icon: Clock,
  },
];

export const socialLinks = [
  {
    id: 1,
    name: "Facebook",
    href: "#",
    icon: FaFacebookF,
    color: "bg-blue-600",
  },
  {
    id: 2,
    name: "Instagram",
    href: "#",
    icon: FaInstagram,
    color: "bg-pink-600",
  },
  {
    id: 3,
    name: "Twitter",
    href: "#",
    icon: FaTwitter,
    color: "bg-sky-500",
  },
  {
    id: 4,
    name: "YouTube",
    href: "#",
    icon: FaYoutube,
    color: "bg-red-600",
  },
];