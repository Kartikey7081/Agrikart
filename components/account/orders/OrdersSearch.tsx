"use client";

import { Search, SlidersHorizontal } from "lucide-react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function OrdersSearch() {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
      <div className="relative w-full sm:w-80">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <Input
          placeholder="Search by Order ID or Product"
          className="pl-10"
        />
      </div>

      <Button variant="outline">
        <SlidersHorizontal size={18} />

        Filter
      </Button>
    </div>
  );
}