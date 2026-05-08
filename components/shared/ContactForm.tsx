"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { User, Mail, MessageSquare, Loader2, Send } from "lucide-react";
import { SuccessModal } from "./SuccessModal";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(3, "Please enter a subject"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type ContactData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Contact form data:", data);
    setIsSubmitting(false);
    setShowSuccess(true);
    reset();
  };

  const inputClass = (hasError: boolean) => `form-input ${hasError ? "error" : ""}`;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label">
              Your Name <span className="text-[#8C2F2F]">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B8F6B]" />
              <input
                type="text"
                placeholder="Full name"
                className={`${inputClass(!!errors.name)} pl-10`}
                {...register("name")}
              />
            </div>
            {errors.name && <p className="text-[#8C2F2F] text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="form-label">
              Email Address <span className="text-[#8C2F2F]">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B8F6B]" />
              <input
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
        </div>

        <div>
          <label className="form-label">
            Subject <span className="text-[#8C2F2F]">*</span>
          </label>
          <input
            type="text"
            placeholder="How can we help you?"
            className={inputClass(!!errors.subject)}
            {...register("subject")}
          />
          {errors.subject && (
            <p className="text-[#8C2F2F] text-xs mt-1">{errors.subject.message}</p>
          )}
        </div>

        <div>
          <label className="form-label">
            Your Message <span className="text-[#8C2F2F]">*</span>
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-[#6B8F6B]" />
            <textarea
              rows={5}
              placeholder="Share your health concerns, questions, or feedback..."
              className={`${inputClass(!!errors.message)} pl-10 resize-none`}
              {...register("message")}
            />
          </div>
          {errors.message && (
            <p className="text-[#8C2F2F] text-xs mt-1">{errors.message.message}</p>
          )}
        </div>

        <motion.button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full justify-center disabled:opacity-70"
          whileTap={{ scale: 0.98 }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending message...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </motion.button>
      </form>

      <SuccessModal isOpen={showSuccess} onClose={() => setShowSuccess(false)} type="contact" />
    </>
  );
}
