"use client";

import { useState } from "react";

import {
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SecurityCard() {
  const [showCurrent, setShowCurrent] =
    useState(false);

  const [showNew, setShowNew] =
    useState(false);

  const [showConfirm, setShowConfirm] =
    useState(false);

  return (
    <div>
      {/* Header */}

      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100">
          <LockKeyhole
            size={24}
            className="text-orange-700"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Change Password
          </h2>

          <p className="text-gray-500">
            Keep your account secure by updating your password regularly.
          </p>
        </div>
      </div>

      {/* Password Form */}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Current Password */}

        <div className="relative">
          <Input
            label="Current Password"
            type={
              showCurrent
                ? "text"
                : "password"
            }
            placeholder="••••••••"
            className="pr-12"
          />

          <button
            type="button"
            onClick={() =>
              setShowCurrent(!showCurrent)
            }
            className="absolute right-4 top-[42px] text-gray-400 hover:text-gray-700"
          >
            {showCurrent ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {/* New Password */}

        <div className="relative">
          <Input
            label="New Password"
            type={
              showNew
                ? "text"
                : "password"
            }
            placeholder="••••••••"
            className="pr-12"
          />

          <button
            type="button"
            onClick={() =>
              setShowNew(!showNew)
            }
            className="absolute right-4 top-[42px] text-gray-400 hover:text-gray-700"
          >
            {showNew ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {/* Confirm Password */}

        <div className="relative">
          <Input
            label="Confirm Password"
            type={
              showConfirm
                ? "text"
                : "password"
            }
            placeholder="••••••••"
            className="pr-12"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirm(!showConfirm)
            }
            className="absolute right-4 top-[42px] text-gray-400 hover:text-gray-700"
          >
            {showConfirm ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </div>

      {/* Button */}

      <div className="mt-8 flex justify-end">
        <Button>
          Update Password
        </Button>
      </div>
    </div>
  );
}