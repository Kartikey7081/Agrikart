"use client";

import { Download, FileText } from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function InvoiceCard() {
  return (
    <Card className="p-6 lg:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
            <FileText size={24} />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Invoice
            </h2>

            <p className="mt-2 text-gray-500">
              Download the invoice for this order for your records.
            </p>
          </div>
        </div>

        <Button>
          <Download size={18} />

          Download Invoice
        </Button>
      </div>
    </Card>
  );
}