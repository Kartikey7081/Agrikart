"use client";

import { User, Mail, Phone } from "lucide-react";

import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";

import AvatarCard from "./AvatarCard";
import SecurityCard from "./SecurityCard";

export default function ProfileCard() {
  return (
    <Card className="overflow-hidden p-8">
      {/* Header */}

      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
          <User
            size={26}
            className="text-green-700"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Profile Information
          </h2>

          <p className="text-gray-500">
            Update your personal information and profile photo.
          </p>
        </div>
      </div>

      {/* Avatar + Profile */}

      <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
        {/* Avatar */}

        <AvatarCard />

        {/* Profile Form */}

        <div className="space-y-5">
          <div className="relative">
            <User
              size={18}
              className="absolute left-4 top-[42px] text-gray-400"
            />

            <Input
              label="Full Name"
              defaultValue="Kartikeya Mishra"
              className="pl-11"
            />
          </div>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-[42px] text-gray-400"
            />

            <Input
              label="Email Address"
              type="email"
              defaultValue="kartikeya@example.com"
              className="pl-11"
            />
          </div>

          <div className="relative">
            <Phone
              size={18}
              className="absolute left-4 top-[42px] text-gray-400"
            />

            <Input
              label="Phone Number"
              defaultValue="+91 9876543210"
              className="pl-11"
            />
          </div>

          <div className="flex justify-end">
            <Button>
              Save Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Divider */}

      <Divider className="my-10" />

      {/* Password */}

      <SecurityCard />
    </Card>
  );
}