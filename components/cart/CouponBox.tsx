"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Tag } from "lucide-react";
import { useForm } from "react-hook-form";

import {
  couponSchema,
  CouponFormValues,
} from "@/lib/coupon-schema";

const CouponBox = () => {
  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
    reset,
  } = useForm<CouponFormValues>({
    resolver: zodResolver(couponSchema),
  });

  const onSubmit = async (
    data: CouponFormValues
  ) => {
    console.log(data);

    // TODO:
    // Apply Coupon API

    reset();
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold text-gray-900">
        Apply Coupon
      </h2>

      <p className="mt-2 text-gray-600">
        Enter your coupon code to get discounts.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 flex flex-col gap-4 md:flex-row"
      >

        <div className="relative flex-1">

          <Tag
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
          />

          <input
            type="text"
            placeholder="Enter Coupon Code"
            {...register("coupon")}
            className="h-12 w-full rounded-xl border border-gray-300 pl-11 pr-4 outline-none focus:border-green-700"
          />

        </div>

        <button
          disabled={isSubmitting}
          className="rounded-xl bg-green-700 px-8 py-3 font-semibold text-white transition hover:bg-green-800"
        >
          Apply
        </button>

      </form>

      {errors.coupon && (
        <p className="mt-3 text-sm text-red-500">
          {errors.coupon.message}
        </p>
      )}

    </div>
  );
};

export default CouponBox;