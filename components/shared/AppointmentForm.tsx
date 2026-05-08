"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { User, Phone, Mail, Stethoscope, Calendar, MessageSquare, Loader2 } from "lucide-react";
import { SuccessModal } from "./SuccessModal";
import { TREATMENTS } from "@/lib/constants";

const appointmentSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Enter a valid 10-digit mobile number")
    .max(13)
    .regex(/^[+]?[0-9]{10,13}$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  treatment: z.string().min(1, "Please select a treatment"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  message: z.string().optional(),
});

type AppointmentData = z.infer<typeof appointmentSchema>;

interface AppointmentFormProps {
  compact?: boolean;
}

export function AppointmentForm({ compact = false }: AppointmentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AppointmentData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentData) => {
    setIsSubmitting(true);
    // Simulate API call — replace with real endpoint
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Appointment data:", data);
    setIsSubmitting(false);
    setShowSuccess(true);
    reset();
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const inputClass = (hasError: boolean) =>
    `form-input ${hasError ? "error" : ""}`;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={`grid gap-4 ${compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}>
          {/* Full Name */}
          <div>
            <label className="form-label" htmlFor="fullName">
              Full Name <span className="text-[#8C2F2F]">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B8F6B]" />
              <input
                id="fullName"
                type="text"
                placeholder="Your full name"
                className={`${inputClass(!!errors.fullName)} pl-10`}
                {...register("fullName")}
              />
            </div>
            {errors.fullName && (
              <p className="text-[#8C2F2F] text-xs mt-1">{errors.fullName.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="form-label" htmlFor="phone">
              Phone Number <span className="text-[#8C2F2F]">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B8F6B]" />
              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                className={`${inputClass(!!errors.phone)} pl-10`}
                {...register("phone")}
              />
            </div>
            {errors.phone && (
              <p className="text-[#8C2F2F] text-xs mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="form-label" htmlFor="email">
              Email Address <span className="text-[#8C2F2F]">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B8F6B]" />
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className={`${inputClass(!!errors.email)} pl-10`}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="text-[#8C2F2F] text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Treatment */}
          <div>
            <label className="form-label" htmlFor="treatment">
              Treatment / Service <span className="text-[#8C2F2F]">*</span>
            </label>
            <div className="relative">
              <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B8F6B]" />
              <select
                id="treatment"
                className={`${inputClass(!!errors.treatment)} pl-10 bg-white appearance-none cursor-pointer`}
                {...register("treatment")}
              >
                <option value="">Select a treatment</option>
                {TREATMENTS.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
                <option value="General Consultation">General Consultation</option>
                <option value="Dosha Assessment">Dosha Assessment</option>
                <option value="Not Sure">Not Sure — Need Guidance</option>
              </select>
            </div>
            {errors.treatment && (
              <p className="text-[#8C2F2F] text-xs mt-1">{errors.treatment.message}</p>
            )}
          </div>

          {/* Preferred Date */}
          <div className={compact ? "" : "md:col-span-2"}>
            <label className="form-label" htmlFor="preferredDate">
              Preferred Date <span className="text-[#8C2F2F]">*</span>
            </label>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B8F6B]" />
              <input
                id="preferredDate"
                type="date"
                min={minDate}
                className={`${inputClass(!!errors.preferredDate)} pl-10`}
                {...register("preferredDate")}
              />
            </div>
            {errors.preferredDate && (
              <p className="text-[#8C2F2F] text-xs mt-1">{errors.preferredDate.message}</p>
            )}
          </div>

          {/* Message */}
          <div className={compact ? "" : "md:col-span-2"}>
            <label className="form-label" htmlFor="message">
              Additional Notes
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-[#6B8F6B]" />
              <textarea
                id="message"
                rows={compact ? 3 : 4}
                placeholder="Describe your health concerns or any specific requirements..."
                className={`${inputClass(false)} pl-10 resize-none`}
                {...register("message")}
              />
            </div>
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full justify-center mt-6 text-base disabled:opacity-70 disabled:cursor-not-allowed"
          whileTap={{ scale: 0.98 }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Booking your appointment...
            </>
          ) : (
            <>
              <Calendar className="w-4 h-4" />
              Book Appointment
            </>
          )}
        </motion.button>

        <p className="text-center text-xs text-[#7a7a6e] mt-3">
          Free consultation for first-time patients · No payment required
        </p>
      </form>

      <SuccessModal isOpen={showSuccess} onClose={() => setShowSuccess(false)} type="appointment" />
    </>
  );
}
