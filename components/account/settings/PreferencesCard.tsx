"use client";

import {
  Globe,
  Palette,
  Coins,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";

import NotificationCard from "./NotificationCard";

export default function PreferencesCard() {
  return (
    <Card className="overflow-hidden p-8">
      {/* Header */}

      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100">
          <Palette
            size={24}
            className="text-purple-700"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Preferences
          </h2>

          <p className="text-gray-500">
            Customize your account experience.
          </p>
        </div>
      </div>

      {/* Preferences */}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Language */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
            <Globe size={16} />
            Language
          </label>

          <select
            className="h-12 w-full rounded-xl border border-gray-300 px-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            defaultValue="English"
          >
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        {/* Theme */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
            <Palette size={16} />
            Theme
          </label>

          <select
            className="h-12 w-full rounded-xl border border-gray-300 px-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            defaultValue="System"
          >
            <option>System</option>
            <option>Light</option>
            <option>Dark</option>
          </select>
        </div>

        {/* Currency */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
            <Coins size={16} />
            Currency
          </label>

          <select
            className="h-12 w-full rounded-xl border border-gray-300 px-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            defaultValue="INR (₹)"
          >
            <option>INR (₹)</option>
            <option>USD ($)</option>
            <option>EUR (€)</option>
          </select>
        </div>

        {/* Country */}

        <div>
          <label className="mb-2 text-sm font-medium text-gray-700">
            Country
          </label>

          <select
            className="h-12 w-full rounded-xl border border-gray-300 px-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            defaultValue="India"
          >
            <option>India</option>
            <option>United States</option>
            <option>United Kingdom</option>
          </select>
        </div>
      </div>

      
      <Divider className="my-10" />

      <NotificationCard />

      <div className="mt-10 flex justify-end">
  <Button>
    Save Preferences
  </Button>
</div>
    </Card>
  );
}