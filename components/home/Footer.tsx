"use client";

import Link from "next/link";
import Image from "next/image";

import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import Container from "../common/Container";

import { footerData } from "@/data/footer";

const Footer = () => {
  return (
    <footer className="bg-[#247a3b] text-white">

      <Container>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">

          {/* Company */}

          <div className="lg:col-span-2">

            <Link href="/" className="inline-flex items-center gap-3">

              <Image
                src="/images/logo/logo.png"
                alt="AgriKart"
                width={60}
                height={60}
                className="rounded-full bg-white p-2"
              />

              <div>

                <h2 className="text-2xl font-bold">
                  AgriKart
                </h2>

                <p className="text-sm text-green-300">
                  Trusted Agriculture Marketplace
                </p>

              </div>

            </Link>

            <p className="mt-6 leading-7 text-gray-300">
              {footerData.description}
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">

                <MapPin size={18} />

                <span>{footerData.address}</span>

              </div>

              <div className="flex items-center gap-3">

                <Phone size={18} />

                <span>{footerData.phone}</span>

              </div>

              <div className="flex items-center gap-3">

                <Mail size={18} />

                <span>{footerData.email}</span>

              </div>

            </div>

          </div>

          {/* Footer Links */}

          {footerData.sections.map((section) => (

            <div key={section.title}>

              <h3 className="mb-6 text-xl font-semibold">
                {section.title}
              </h3>

              <div className="space-y-4">

                {section.links.map((link) => (

                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-gray-300 transition hover:text-green-400"
                  >
                    {link.label}
                  </Link>

                ))}

              </div>

            </div>

          ))}

        </div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 md:flex-row">

          <p className="text-sm text-gray-400">
            © 2026 AgriKart. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">

            <Link
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-green-600"
            >
              <FaFacebookF size={18} />
            </Link>

            <Link
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-green-600"
            >
             <FaInstagram size={18} />
            </Link>

            <Link
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-green-600"
            >
             <FaYoutube size={18} />
            </Link>

            <Link
              href="#"
              className="rounded-full bg-white/10 p-3 transition hover:bg-green-600"
            >
           <FaLinkedinIn size={18} />
            </Link>

          </div>

        </div>

      </Container>

    </footer>
  );
};

export default Footer;