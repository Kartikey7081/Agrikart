"use client";

import Link from "next/link";
import { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface SidebarItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
  active?: boolean;
}

export default function SidebarItem({
  href,
  icon: Icon,
  label,
  active = false,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
        active
          ? "bg-green-50 text-green-700"
          : " hover:text-green-700 hover:bg-green-50 hover:font-bold"
      )}
    >
      <Icon size={18} />

      <span>{label}</span>
    </Link>
  );
}