"use client";

import { useState } from "react";

import {
  Bell,
  Mail,
  Smartphone,
  Gift,
} from "lucide-react";

interface ToggleRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}

function ToggleRow({
  icon,
  title,
  description,
  checked,
  onChange,
}: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-gray-100 p-3">
          {icon}
        </div>

        <div>
          <h4 className="font-semibold text-gray-900">
            {title}
          </h4>

          <p className="text-sm text-gray-500">
            {description}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onChange}
        className={`relative h-7 w-14 rounded-full transition-all ${
          checked
            ? "bg-green-600"
            : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
            checked
              ? "left-8"
              : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function NotificationCard() {
  const [email, setEmail] =
    useState(true);

  const [sms, setSms] =
    useState(false);

  const [push, setPush] =
    useState(true);

  const [offers, setOffers] =
    useState(true);

  return (
    <div>
      {/* Header */}

      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100">
          <Bell
            size={24}
            className="text-yellow-700"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Notifications
          </h2>

          <p className="text-gray-500">
            Choose how you had like to receive updates.
          </p>
        </div>
      </div>

      {/* Toggles */}

      <div className="space-y-4">
        <ToggleRow
          icon={
            <Mail
              size={20}
              className="text-green-700"
            />
          }
          title="Email Notifications"
          description="Receive order updates by email."
          checked={email}
          onChange={() =>
            setEmail(!email)
          }
        />

        <ToggleRow
          icon={
            <Smartphone
              size={20}
              className="text-blue-700"
            />
          }
          title="SMS Notifications"
          description="Receive important SMS alerts."
          checked={sms}
          onChange={() =>
            setSms(!sms)
          }
        />

        <ToggleRow
          icon={
            <Bell
              size={20}
              className="text-purple-700"
            />
          }
          title="Push Notifications"
          description="Receive app notifications."
          checked={push}
          onChange={() =>
            setPush(!push)
          }
        />

        <ToggleRow
          icon={
            <Gift
              size={20}
              className="text-pink-700"
            />
          }
          title="Promotional Offers"
          description="Receive discounts and exclusive offers."
          checked={offers}
          onChange={() =>
            setOffers(!offers)
          }
        />
      </div>
    </div>
  );
}