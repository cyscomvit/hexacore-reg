"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { ShieldAlert, CheckCircle2 } from "lucide-react";
import { registerSchema, type RegisterInput } from "@/lib/schema";
import { registerAction } from "@/app/actions/register";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      isVitStudent: "yes",
    }
  });

  const onSubmit = async (data: RegisterInput) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      const result = await registerAction(data);
      if (result.success) {
        router.push("/success");
      } else {
        setServerError(result.error || "An unexpected error occurred. Please try again.");
      }
    } catch (error) {
      setServerError("Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full space-y-8 glass p-8 md:p-10 rounded-2xl relative overflow-hidden">
        {/* Subtle background glow for the card */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-[60px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Join HEXACORE</h2>
            <p className="mt-2 text-sm text-gray-400">
              Fill out the form below to secure your spot.
            </p>
          </div>

          {serverError && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p className="text-sm text-red-300">{serverError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-1">
                  Full Name
                </label>
                <input
                  {...register("fullName")}
                  id="fullName"
                  type="text"
                  className="input-field"
                  placeholder="John Doe"
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>}
              </div>

              <div>
                <label htmlFor="registrationNumber" className="block text-sm font-medium text-gray-300 mb-1">
                  Registration Number
                </label>
                <input
                  {...register("registrationNumber")}
                  id="registrationNumber"
                  type="text"
                  className="input-field"
                  placeholder="23BCEXXXX"
                />
                {errors.registrationNumber && <p className="mt-1 text-xs text-red-400">{errors.registrationNumber.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                  Email Address
                </label>
                <input
                  {...register("email")}
                  id="email"
                  type="email"
                  className="input-field"
                  placeholder="john@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-300 mb-1">
                  Phone Number
                </label>
                <input
                  {...register("phoneNumber")}
                  id="phoneNumber"
                  type="tel"
                  className="input-field"
                  placeholder="9876543210"
                />
                {errors.phoneNumber && <p className="mt-1 text-xs text-red-400">{errors.phoneNumber.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="college" className="block text-sm font-medium text-gray-300 mb-1">
                School / College Name
              </label>
              <input
                {...register("college")}
                id="college"
                type="text"
                className="input-field"
                placeholder="VIT Chennai"
              />
              {errors.college && <p className="mt-1 text-xs text-red-400">{errors.college.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Are you from VIT?
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    {...register("isVitStudent")}
                    type="radio"
                    value="yes"
                    className="w-4 h-4 text-cyan-500 bg-slate-900 border-gray-600 focus:ring-cyan-500"
                  />
                  <span className="text-gray-300">Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    {...register("isVitStudent")}
                    type="radio"
                    value="no"
                    className="w-4 h-4 text-cyan-500 bg-slate-900 border-gray-600 focus:ring-cyan-500"
                  />
                  <span className="text-gray-300">No</span>
                </label>
              </div>
              {errors.isVitStudent && <p className="mt-1 text-xs text-red-400">{errors.isVitStudent.message}</p>}
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input
                {...register("termsAccepted")}
                id="termsAccepted"
                type="checkbox"
                className="mt-1 w-4 h-4 rounded text-cyan-500 bg-slate-900 border-gray-600 focus:ring-cyan-500"
              />
              <div>
                <label htmlFor="termsAccepted" className="text-sm text-gray-300 cursor-pointer">
                  I agree to the terms and conditions and privacy policy of HEXACORE.
                </label>
                {errors.termsAccepted && <p className="mt-1 text-xs text-red-400">{errors.termsAccepted.message}</p>}
              </div>
            </div>

            <div className="pt-2">
              <Turnstile
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA"} // Fallback to dummy key if not set
                onSuccess={(token) => {
                  setValue("turnstileToken", token, { shouldValidate: true });
                }}
                options={{
                  theme: "dark",
                }}
              />
              {errors.turnstileToken && <p className="mt-1 text-xs text-red-400">{errors.turnstileToken.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-cta mt-4 flex items-center justify-center gap-2 text-lg py-3"
            >
              {isSubmitting ? (
                <span className="inline-block w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  Register <CheckCircle2 className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
