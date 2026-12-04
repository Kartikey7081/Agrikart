"use client";

import { useRef, useState } from "react";

import Image from "next/image";

import {
  Camera,
  Plus,
  Trash2,
} from "lucide-react";

interface PreviewImage {
  id: number;
  url: string;
}

export default function ReviewImages() {
  const inputRef =
    useRef<HTMLInputElement>(null);

  const [images, setImages] =
    useState<PreviewImage[]>([]);

  const handleSelect = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;

    if (!files) return;

    const selected = Array.from(files);

    const previews = selected
      .slice(0, 5 - images.length)
      .map((file, index) => ({
        id: Date.now() + index,
        url: URL.createObjectURL(file),
      }));

    setImages((prev) => [
      ...prev,
      ...previews,
    ]);
  };

  const removeImage = (
    id: number
  ) => {
    setImages((prev) =>
      prev.filter(
        (image) => image.id !== id
      )
    );
  };

  return (
    <section>
      {/* Header */}

      <div className="mb-4 flex items-center gap-3">
        <Camera
          size={22}
          className="text-green-700"
        />

        <div>
          <h2 className="text-xl font-semibold">
            Upload Photos
          </h2>

          <p className="text-sm text-gray-500">
            Add up to 5 images with your review.
          </p>
        </div>
      </div>

      {/* Upload Grid */}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {/* Existing Images */}

        {images.map((image) => (
          <div
            key={image.id}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-gray-200"
          >
            <Image
              src={image.url}
              alt="Review"
              fill
              className="object-cover"
            />

            <button
              type="button"
              onClick={() =>
                removeImage(image.id)
              }
              className="
                absolute
                right-2
                top-2
                rounded-full
                bg-red-600
                p-2
                text-white
                opacity-0
                transition
                group-hover:opacity-100
              "
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}

        {/* Upload Box */}

        {images.length < 5 && (
          <button
            type="button"
            onClick={() =>
              inputRef.current?.click()
            }
            className="
              flex
              aspect-square
              flex-col
              items-center
              justify-center
              rounded-2xl
              border-2
              border-dashed
              border-gray-300
              transition
              hover:border-green-600
              hover:bg-green-50
            "
          >
            <Plus
              size={34}
              className="text-green-700"
            />

            <span className="mt-3 text-sm font-medium text-gray-600">
              Add Photo
            </span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        hidden
        type="file"
        multiple
        accept="image/*"
        onChange={handleSelect}
      />
    </section>
  );
}