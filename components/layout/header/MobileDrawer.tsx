"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { categories } from "@/data/navbarCategories";
import Logo from "./Logo";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const MobileDrawer = ({ isOpen, onClose }: Props) => {
  return (
    <>
      {/* Overlay */}

      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-all duration-300 ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Drawer */}

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-[85%] max-w-[340px] bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b p-5">

          <Logo />

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <X size={24} />
          </button>

        </div>

        {/* Menu */}

        <div className="overflow-y-auto p-5">

          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
            Categories
          </h3>

          <div className="space-y-2">

            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                onClick={onClose}
                className="block rounded-xl px-4 py-3 font-medium text-gray-800 transition-all duration-300 hover:bg-green-50 hover:text-green-700"
              >
                {category.name}
              </Link>
            ))}

          </div>

          <div className="my-6 border-t" />

          <div className="space-y-2">

            <Link
              href="/wishlist"
              onClick={onClose}
              className="block rounded-xl px-4 py-3 font-medium text-gray-800 hover:bg-green-50"
            >
              Wishlist
            </Link>

            <Link
              href="/orders"
              onClick={onClose}
              className="block rounded-xl px-4 py-3 font-medium text-gray-800 hover:bg-green-50"
            >
              My Orders
            </Link>

            <Link
              href="/login"
              onClick={onClose}
              className="block rounded-xl px-4 py-3 font-medium text-gray-800 hover:bg-green-50"
            >
              Login
            </Link>

            <Link
              href="/contact"
              onClick={onClose}
              className="block rounded-xl px-4 py-3 font-medium text-gray-800 hover:bg-green-50"
            >
              Contact
            </Link>

          </div>

        </div>

      </aside>
    </>
  );
};

export default MobileDrawer;