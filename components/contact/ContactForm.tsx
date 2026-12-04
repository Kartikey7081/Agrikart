"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { useForm } from "react-hook-form";

import {
  ContactFormValues,
  contactSchema,
} from "@/lib/contact-schema";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (
    data: ContactFormValues
  ) => {
    console.log(data);

    // TODO:
    // Call your API here

    reset();
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

      {/* Heading */}

      <span className="text-sm font-semibold uppercase tracking-[3px] text-green-700">
        Contact Form
      </span>

      <h2 className="mt-3 text-4xl font-bold text-black">
        Send Us A Message
      </h2>

      <p className="mt-3 text-gray-600">
        We had love to hear from you. Fill out the form below and our team will
        get back to you as soon as possible.
      </p>

      {/* Form */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-5"
      >

        {/* Name + Email */}

        <div className="grid gap-5 md:grid-cols-2">

          {/* Name */}

          <div>

            <div className="relative">

              <User
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
              />

              <input
                type="text"
                placeholder="Full Name"
                {...register("name")}
                className="h-14 w-full rounded-xl border border-gray-300 pl-12 pr-4 outline-none transition focus:border-green-700"
              />

            </div>

            {errors.name && (
              <p className="mt-2 text-sm text-red-500">
                {errors.name.message}
              </p>
            )}

          </div>

          {/* Email */}

          <div>

            <div className="relative">

              <Mail
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
              />

              <input
                type="email"
                placeholder="Email Address"
                {...register("email")}
                className="h-14 w-full rounded-xl border border-gray-300 pl-12 pr-4 outline-none transition focus:border-green-700"
              />

            </div>

            {errors.email && (
              <p className="mt-2 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}

          </div>

        </div>

        {/* Phone */}

        <div>

          <div className="relative">

            <Phone
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
            />

            <input
              type="text"
              placeholder="Phone Number"
              {...register("phone")}
              className="h-14 w-full rounded-xl border border-gray-300 pl-12 pr-4 outline-none transition focus:border-green-700"
            />

          </div>

          {errors.phone && (
            <p className="mt-2 text-sm text-red-500">
              {errors.phone.message}
            </p>
          )}

        </div>

        {/* Subject */}

        <div>

          <div className="relative">

            <Mail
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-green-700"
            />

            <input
              type="text"
              placeholder="Subject"
              {...register("subject")}
              className="h-14 w-full rounded-xl border border-gray-300 pl-12 pr-4 outline-none transition focus:border-green-700"
            />

          </div>

          {errors.subject && (
            <p className="mt-2 text-sm text-red-500">
              {errors.subject.message}
            </p>
          )}

        </div>

        {/* Message */}

        <div>

          <div className="relative">

            <MessageSquare
              size={20}
              className="absolute left-4 top-5 text-green-700"
            />

            <textarea
              rows={4}
              placeholder="Write your message..."
              {...register("message")}
              className="w-full rounded-xl border border-gray-300 pl-12 pr-4 pt-4 outline-none transition focus:border-green-700"
            />

          </div>

          {errors.message && (
            <p className="mt-2 text-sm text-red-500">
              {errors.message.message}
            </p>
          )}

        </div>

        {/* Button */}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-green-700 text-lg font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-70"
        >

          <Send size={20} />

          {isSubmitting
            ? "Sending..."
            : "Send Message"}

        </button>

      </form>

    </div>
  );
};

export default ContactForm;