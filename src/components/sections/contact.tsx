"use client";

import { useState, useRef, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Mail, Phone, Send, CheckCircle, AlertCircle, Loader2, MapPin } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Captcha, type CaptchaHandle } from "@/components/ui/captcha";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  company: z.string().optional(),
  subject: z.string().min(2, { message: "Subject must be at least 2 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<CaptchaHandle>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ subject?: string; message?: string }>).detail;
      if (detail?.subject) {
        setValue("subject", detail.subject, { shouldValidate: false });
      }
      if (detail?.message) {
        setValue("message", detail.message, { shouldValidate: false });
      }
    };
    window.addEventListener("softvarse:prefill-contact", handler);
    return () => window.removeEventListener("softvarse:prefill-contact", handler);
  }, [setValue]);

  const submitForm = async (values: FormValues) => {
    setStatus("loading");
    setStatusMessage("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_gf0uunb";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_6fl5fb9";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "B42oir_X-z2Hs6pZL";

    if (!publicKey) {
      setStatus("error");
      setStatusMessage(
        "EmailJS Public Key is missing. Please set NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in your .env.local file."
      );
      return;
    }

    if (!captchaToken) {
      setStatus("error");
      setStatusMessage("Please complete the verification challenge before submitting.");
      return;
    }

    try {
      // Dynamically import EmailJS only when the user submits the form
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: values.name,
          email: values.email,
          company: values.company?.trim() || "N/A",
          subject: values.subject,
          message: values.message,
          "g-recaptcha-response": captchaToken,
        },
        publicKey
      );

      setStatus("success");
      setStatusMessage("Thank you for your message. We will get back to you shortly!");
      reset();
      setCaptchaToken(null);
      captchaRef.current?.reset();
    } catch (error: unknown) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      const errText =
        typeof error === "object" && error !== null && "text" in error
          ? String((error as { text: unknown }).text)
          : error instanceof Error
            ? error.message
            : "Failed to send message. Please try again later or reach out directly at softvarse@gmail.com.";
      setStatusMessage(errText);
      setCaptchaToken(null);
      captchaRef.current?.reset();
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 relative overflow-hidden content-visibility-auto"
      style={{
        background:
          "linear-gradient(180deg, rgba(240,246,255,0.5) 0%, rgba(255,255,255,0.92) 100%)",
      }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px glow-divider" />
        <div
          className="water-blob-1 hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] blur-[120px]"
          style={{ background: "rgba(0,70,213,0.07)" }}
        />
        <div className="absolute inset-0 dot-grid opacity-30" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 section-badge px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[#0052cc]" aria-hidden="true" />
            <span className="text-sm font-bold tracking-wider uppercase text-[#0052cc]">
              Get In Touch
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-extrabold font-heading mb-5"
            style={{ color: "#0d1f5c" }}
          >
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Ready to start your next project? Get in touch with our team for a free technical consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass-card p-5 sm:p-8 rounded-2xl">
              <h3
                className="text-xl sm:text-2xl font-extrabold mb-5 sm:mb-6 font-heading"
                style={{ color: "#0d1f5c" }}
              >
                Contact Information
              </h3>
              <address className="not-italic space-y-5 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 glossy-icon rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#0052cc]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-0.5 sm:mb-1 uppercase tracking-wider font-bold">
                      Email Us
                    </p>
                    <a
                      href="mailto:softvarse@gmail.com"
                      className="text-sm font-bold hover:text-[#0046d5] transition-colors break-all"
                      style={{ color: "#0d1f5c" }}
                    >
                      softvarse@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 glossy-icon rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#0052cc]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-0.5 sm:mb-1 uppercase tracking-wider font-bold">
                      Call Us
                    </p>
                    <a
                      href="tel:+918989791230"
                      className="text-sm font-bold hover:text-[#0046d5] transition-colors"
                      style={{ color: "#0d1f5c" }}
                    >
                      +91 89897 91230
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 glossy-icon rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#0052cc]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 mb-0.5 sm:mb-1 uppercase tracking-wider font-bold">
                      Location
                    </p>
                    <p className="text-sm font-bold" style={{ color: "#0d1f5c" }}>
                      Indore, Madhya Pradesh, India
                    </p>
                  </div>
                </div>
              </address>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-5 sm:p-8 rounded-2xl">
            <h3
              className="text-xl sm:text-2xl font-extrabold mb-5 sm:mb-6 font-heading"
              style={{ color: "#0d1f5c" }}
            >
              Send us a Message
            </h3>
            <form
              onSubmit={(e) => {
                void handleSubmit(submitForm)(e);
              }}
              noValidate
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="text-slate-700 text-sm font-bold">
                    Full Name
                  </Label>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    placeholder="John Doe"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="w-full px-4 py-3 rounded-xl text-sm glossy-input"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="text-red-700 text-xs font-medium">
                      {errors.name.message as string}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email" className="text-slate-700 text-sm font-bold">
                    Email Address
                  </Label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="w-full px-4 py-3 rounded-xl text-sm glossy-input"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="text-red-700 text-xs font-medium">
                      {errors.email.message as string}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-company" className="text-slate-700 text-sm font-bold">
                    Company (Optional)
                  </Label>
                  <input
                    id="contact-company"
                    autoComplete="organization"
                    placeholder="Your Company Ltd."
                    className="w-full px-4 py-3 rounded-xl text-sm glossy-input"
                    {...register("company")}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-subject" className="text-slate-700 text-sm font-bold">
                    Subject
                  </Label>
                  <input
                    id="contact-subject"
                    placeholder="How can we help?"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    className="w-full px-4 py-3 rounded-xl text-sm glossy-input"
                    {...register("subject")}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" role="alert" className="text-red-700 text-xs font-medium">
                      {errors.subject.message as string}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-slate-700 text-sm font-bold">
                  Message
                </Label>
                <textarea
                  id="contact-message"
                  placeholder="Tell us about your requirements or questions..."
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="w-full px-4 py-3 rounded-xl text-sm resize-none glossy-input"
                  {...register("message")}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="text-red-700 text-xs font-medium">
                    {errors.message.message as string}
                  </p>
                )}
              </div>

              {/* Turnstile / reCAPTCHA widget */}
              <div className="flex justify-center items-center w-full min-h-[66px] py-1">
                <Captcha
                  ref={captchaRef}
                  className="flex justify-center items-center"
                  onVerify={(token) => {
                    setCaptchaToken(token);
                    if (status === "error") {
                      setStatus("idle");
                      setStatusMessage("");
                    }
                  }}
                  onExpire={() => setCaptchaToken(null)}
                  onError={() => setCaptchaToken(null)}
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Message Sent Successfully!</p>
                    <p className="text-emerald-800 text-xs mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Unable to Send Message</p>
                    <p className="text-red-800 text-xs mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="glossy-btn w-full py-4 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
