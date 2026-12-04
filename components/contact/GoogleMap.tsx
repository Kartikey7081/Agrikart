import Link from "next/link";
import {
  
  MapPin,
  Phone,
  Mail,
  Clock
  
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: FaFacebookF,
    color: "hover:bg-blue-600",
  },
  {
    name: "Instagram",
    href: "#",
    icon: FaInstagram,
    color: "hover:bg-pink-600",
  },
  {
    name: "Twitter",
    href: "#",
    icon: FaTwitter,
    color: "hover:bg-sky-500",
  },
  {
    name: "YouTube",
    href: "#",
    icon: FaYoutube,
    color: "hover:bg-red-600",
  },
];

const GoogleMap = () => {
  return (
    <div className="space-y-6">

      {/* Google Map */}

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-200 p-6">

          <h2 className="text-3xl font-bold text-black">
            Find Us
          </h2>

          <p className="mt-2 text-gray-600">
            Visit our office or contact us directly.
          </p>

        </div>

        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=New+Delhi&output=embed"
          className="h-[350px] w-full"
          loading="lazy"
        />

      </div>

      {/* Contact Details */}

      {/* <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

        <h3 className="text-2xl font-bold text-black">
          Contact Details
        </h3>

        <div className="mt-6 space-y-5">

          <div className="flex items-start gap-4">

            <MapPin
              className="mt-1 text-green-700"
              size={22}
            />

            <div>

              <h4 className="font-semibold text-black">
                Office Address
              </h4>

              <p className="text-gray-600">
                123 Green Street,
                <br />
                Agriculture Market,
                <br />
                New Delhi 110001
              </p>

            </div>

          </div>

          <div className="flex items-start gap-4">

            <Phone
              className="mt-1 text-green-700"
              size={22}
            />

            <div>

              <h4 className="font-semibold text-black">
                Phone
              </h4>

              <p className="text-gray-600">
                +91 98765 43210
              </p>

            </div>

          </div>

          <div className="flex items-start gap-4">

            <Mail
              className="mt-1 text-green-700"
              size={22}
            />

            <div>

              <h4 className="font-semibold text-black">
                Email
              </h4>

              <p className="text-gray-600">
                support@agrikart.com
              </p>

            </div>

          </div>

          <div className="flex items-start gap-4">

            <Clock
              className="mt-1 text-green-700"
              size={22}
            />

            <div>

              <h4 className="font-semibold text-black">
                Working Hours
              </h4>

              <p className="text-gray-600">
                Monday - Saturday
                <br />
                9:00 AM - 6:00 PM
              </p>

            </div>

          </div>

        </div>

      </div> */}

      {/* Social */}

      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

        <h3 className="text-2xl font-bold text-black">
          Follow Us
        </h3>

        <div className="mt-6 flex gap-4">

          {socialLinks.map((item) => {

            const Icon = item.icon;

            return (

              <Link
                key={item.name}
                href={item.href}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${item.color} hover:text-white`}
              >

                <Icon size={20} />

              </Link>

            );

          })}

        </div>

      </div>

    </div>
  );
};

export default GoogleMap;