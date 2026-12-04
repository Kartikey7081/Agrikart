"use client";

import { useForm } from "react-hook-form";
import { Home, Building2, MapPin } from "lucide-react";

type AddressType = "Home" | "Office" | "Other";

export interface AddAddressFormValues {
  fullName: string;
  phone: string;
  house: string;
  street: string;
  landmark: string;
  pincode: string;
  city: string;
  state: string;
  type: AddressType;
  isDefault: boolean;
}

interface Props {
  initialValues?: Partial<AddAddressFormValues>;
  onCancel?: () => void;
  onSubmit?: (data: AddAddressFormValues) => void;
}

export default function AddAddressForm({
  initialValues,
  onCancel,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
  } = useForm<AddAddressFormValues>({
    defaultValues: {
      fullName: initialValues?.fullName ?? "",
      phone: initialValues?.phone ?? "",
      house: initialValues?.house ?? "",
      street: initialValues?.street ?? "",
      landmark: initialValues?.landmark ?? "",
      pincode: initialValues?.pincode ?? "",
      city: initialValues?.city ?? "",
      state: initialValues?.state ?? "",
      type: initialValues?.type ?? "Home",
      isDefault: initialValues?.isDefault ?? false,
    },
  });

  const selectedType = watch("type");

  const submit = (data: AddAddressFormValues) => {
    onSubmit?.(data);
  };

  const addressTypes: {
    label: AddressType;
    icon: React.ReactNode;
  }[] = [
    {
      label: "Home",
      icon: <Home size={18} />,
    },
    {
      label: "Office",
      icon: <Building2 size={18} />,
    },
    {
      label: "Other",
      icon: <MapPin size={18} />,
    },
  ];

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-5 text-black"
    >
      {/* Full Name */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Full Name
        </label>

        <input
          {...register("fullName")}
          placeholder="Enter full name"
          className="h-12 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-green-500"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Mobile Number
        </label>

        <input
          {...register("phone")}
          placeholder="+91 9876543210"
          className="h-12 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-green-500"
        />
      </div>

      {/* House */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          House / Flat No.
        </label>

        <input
          {...register("house")}
          placeholder="Flat, House no., Building"
          className="h-12 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-green-500"
        />
      </div>

      {/* Street */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Area / Street
        </label>

        <textarea
          rows={3}
          {...register("street")}
          placeholder="Area, Street, Sector, Village..."
          className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-green-500"
        />
      </div>

      {/* Landmark */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Landmark
        </label>

        <input
          {...register("landmark")}
          placeholder="Nearby landmark"
          className="h-12 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-green-500"
        />
      </div>

      {/* City + State */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium">
            City
          </label>

          <input
            {...register("city")}
            placeholder="City"
            className="h-12 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-green-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            State
          </label>

          <input
            {...register("state")}
            placeholder="State"
            className="h-12 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-green-500"
          />
        </div>
      </div>

      {/* Pincode */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Pincode
        </label>

        <input
          {...register("pincode")}
          placeholder="208001"
          className="h-12 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-green-500"
        />
      </div>

      {/* Address Type */}
      <div>
        <label className="mb-3 block text-sm font-medium">
          Save Address As
        </label>

        <div className="grid grid-cols-3 gap-3">
          {addressTypes.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                setValue("type", item.label)
              }
              className={`flex h-14 items-center justify-center gap-2 rounded-xl border transition ${
                selectedType === item.label
                  ? "border-green-600 bg-green-50 text-green-700"
                  : "border-gray-200 hover:border-green-400"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Default */}
      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          {...register("isDefault")}
          className="h-5 w-5 accent-green-600"
        />

        <span className="text-sm">
          Make this my default address
        </span>
      </label>

      {/* Buttons */}
      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-xl border border-gray-300 py-3 font-medium transition hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="flex-1 rounded-xl bg-green-600 py-3 font-medium text-white transition hover:bg-green-700"
        >
          Save Address
        </button>
      </div>
    </form>
  );
}