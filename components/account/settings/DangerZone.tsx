"use client";

import {
  AlertTriangle,
  Laptop,
  LogOut,
  Shield,
  Trash2,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";

export default function DangerZone() {
  return (
    <Card className="overflow-hidden border border-red-200 p-8">
      {/* Header */}

      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100">
          <AlertTriangle
            size={24}
            className="text-red-600"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-red-700">
            Danger Zone
          </h2>

          <p className="text-gray-500">
            Manage account security and permanent account actions.
          </p>
        </div>
      </div>

      {/* Active Sessions */}

      <div className="mt-10">
        <div className="mb-6 flex items-center gap-3">
          <Shield
            size={22}
            className="text-green-700"
          />

          <h3 className="text-xl font-semibold">
            Active Sessions
          </h3>
        </div>

        <div className="space-y-4">
          {/* Current Device */}

          <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-green-100 p-3">
                <Laptop
                  size={22}
                  className="text-green-700"
                />
              </div>

              <div>
                <h4 className="font-semibold">
                  Chrome • macOS
                </h4>

                <p className="text-sm text-green-600">
                  Current Device
                </p>
              </div>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              Active
            </span>
          </div>

          {/* Other Device */}

          <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-gray-100 p-3">
                <Laptop
                  size={22}
                  className="text-gray-600"
                />
              </div>

              <div>
                <h4 className="font-semibold">
                  Safari • iPhone
                </h4>

                <p className="text-sm text-gray-500">
                  Last active 2 days ago
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button variant="outline">
            <LogOut size={18} />

            Logout Other Devices
          </Button>
        </div>
      </div>

      <Divider className="my-10" />

      {/* Delete Account */}

      <div>
        <div className="mb-6 flex items-center gap-3">
          <Trash2
            size={22}
            className="text-red-600"
          />

          <h3 className="text-xl font-semibold text-red-700">
            Delete Account
          </h3>
        </div>

        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
          <p className="text-gray-700">
            Deleting your account will permanently remove:
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-gray-600">
            <li>Your profile information</li>
            <li>Saved addresses</li>
            <li>Wishlist</li>
            <li>Order history</li>
            <li>Reviews & ratings</li>
            <li>Notification preferences</li>
          </ul>

          <div className="mt-6 rounded-xl border border-red-300 bg-white p-4">
            <p className="text-sm text-red-600">
              ⚠ This action is permanent and cannot be undone.
            </p>
          </div>

          <div className="mt-8 flex justify-end">
            <Button className="bg-red-600 hover:bg-red-700">
              <Trash2 size={18} />

              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}