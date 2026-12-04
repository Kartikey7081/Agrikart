"use client";

import {
  Headphones,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function NeedHelp() {
  return (
    <Card className="p-6 lg:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-green-100 p-3 text-green-700">
            <Headphones size={24} />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Need Help?
            </h2>

            <p className="mt-2 text-gray-500">
              Our support team is available to help with your order.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="outline">
            <PhoneCall size={18} />

            Call Support
          </Button>

          <Button>
            <MessageCircle size={18} />

            Chat Support
          </Button>
        </div>
      </div>
    </Card>
  );
}