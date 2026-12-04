"use client";

import { Camera, Trash2, Upload, User } from "lucide-react";

import Button from "@/components/ui/Button";

export default function AvatarCard() {
  return (
    <div className="flex flex-col items-center">
      {/* Avatar */}

      <div className="relative">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-green-100 bg-gray-100">
          <User
            size={80}
            className="text-gray-400"
          />
        </div>

        <button
          type="button"
          className="
            absolute
            bottom-2
            right-2
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-green-600
            text-white
            shadow-lg
            transition
            hover:bg-green-700
          "
        >
          <Camera size={18} />
        </button>
      </div>

      {/* Info */}

      <div className="mt-5 text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          Profile Photo
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          JPG, PNG or WEBP
        </p>

        <p className="text-xs text-gray-400">
          Maximum size: 5 MB
        </p>
      </div>

      {/* Buttons */}

      <div className="mt-4 w-full space-y-1">
        <Button className="mx-auto">
          <Upload size={13} />
          Upload Photo
        </Button>

        <Button
          variant="outline"
          className=" mx-auto"
        >
          <Trash2 size={13} />
          Remove Photo
        </Button>
      </div>
    </div>
  );
}