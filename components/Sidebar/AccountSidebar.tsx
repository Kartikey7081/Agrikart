"use client";

import {
  LayoutDashboard,
  Package,
  MapPin,
  Heart,
  Star,
  TicketPercent,
  Settings,
  LogOut,
} from "lucide-react";

import Card from "@/components/ui/Card";

import SidebarItem from "./SidebarItem";
import SupportCard from "./SupportCard";

export default function AccountSidebar() {
  return (
    <aside>
      <Card className="p-4 text-black">
        <h2 className="mb-4 px-2 text-lg font-semibold">
          My Account
        </h2>

        <nav className="space-y-1">
          <SidebarItem
            href="/"
            icon={LayoutDashboard}
            label="Dashboard"
          />

          <SidebarItem
            href="/account/orders"
            icon={Package}
            label="My Orders"
          
          />

          <SidebarItem
            href="/account/addresses"
            icon={MapPin}
            label="My Addresses"
          />

          <SidebarItem
            href="/account/wishlist"
            icon={Heart}
            label="Wishlist"
          />

          <SidebarItem
            href="/account/reviews"
            icon={Star}
            label="Reviews"
          />

          <SidebarItem
            href="/account/coupons"
            icon={TicketPercent}
            label="Coupons"
          />

          <SidebarItem
            href="/account/settings"
            icon={Settings}
            label="Account Settings"
          />

          <SidebarItem
            href="/logout"
            icon={LogOut}
            label="Logout"
          />
        </nav>
      </Card>

      <SupportCard />
    </aside>
  );
}