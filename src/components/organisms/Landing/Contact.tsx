"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { InputField, TextareaField } from "../../molecules";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .min(7, "Invalid phone number")
    .regex(/^[0-9+\-()\s]*$/, "Invalid phone number"),
  message: z.string().min(1, "Message is required"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log("Form submitted:", data);
    reset();
  };

  return (
    <div className="flex flex-col md:flex-row gap-10 px-6 md:px-20 py-12">
      {/* Left Info Section */}
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl font-bold text-[#009193]">
          have a <p> question?</p>
        </h1>
        <p className="text-gray-600 leading-relaxed">
          We're here to help! Fill out the form or reach us via email or phone.
          Our Customer Care Team is available to help you get the best
          experience whether you have an issue about your order or looking for
          helpful tips.
          <br />
          <br />
          Everyone gets a personalized response, so please allow 24 hours during
          business hours for a reply. Our business hours are M-F from 9am to
          5pm.
        </p>

        <div className="space-y-3 text-gray-800">
          <div className="flex items-center gap-3">
            <img src="./mail.svg" className="w-[20px]" /> support@tirnu.com
          </div>
          <div className="flex items-center gap-3">
            <img src="./call.svg" className="w-[20px]" /> 1234567890
          </div>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="md:w-1/2 w-full">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <InputField
            placeholder="First Name"
            register={register}
            name="firstName"
            error={errors.firstName}
          />
          <InputField
            placeholder="Last Name"
            register={register}
            name="lastName"
            error={errors.lastName}
          />
          <div className="col-span-2">
            <InputField
              type="email"
              placeholder="Email"
              register={register}
              name="email"
              error={errors.email}
            />
          </div>
          <div className="col-span-2">
            <InputField
              placeholder="Phone Number"
              register={register}
              name="phone"
              error={errors.phone}
            />
          </div>
          <div className="col-span-2">
            <TextareaField
              placeholder="Message"
              register={register}
              name="message"
              error={errors.message}
            />
          </div>
          <div className="col-span-2">
            <button
              type="submit"
              className="w-full py-3 border border-[#009193] bg-[#009193] hover:bg-[#fff] hover:text-[#009193] text-white font-semibold rounded-md transition cursor-pointer"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export { ContactForm };
