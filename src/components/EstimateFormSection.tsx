"use client";

import { useState, useEffect, useRef, type FormEvent, type ChangeEvent } from "react";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Clock,
} from "lucide-react";
import {
  BUSINESS_INFO,
  getWhatsAppUrl,
  type ServiceOption,
} from "@/data/site-data";
import {
  trackPhoneClick,
  trackWhatsAppClick,
  trackEstimateFormSubmitted,
  trackEmailClick,
} from "@/lib/analytics";
import {
  ESTIMATE_PREFILL_EVENT,
  type EstimatePrefillDetail,
} from "@/lib/estimate-bridge";

const SERVICE_OPTIONS: ServiceOption[] = [
  "Tree Removal",
  "Tree Trimming",
  "Tree Pruning",
  "Emergency Tree Service",
  "Tree Cleanup & Hauling",
  "Other",
];

interface PhotoPreview {
  file: File;
  previewUrl: string;
}

export function EstimateFormSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityZip, setCityZip] = useState("");
  const [serviceRequired, setServiceRequired] =
    useState<ServiceOption>("Tree Removal");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);
  const [honeypot, setHoneypot] = useState("");
  const renderedAtRef = useRef<number>(0);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    renderedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const customEvent = event as CustomEvent<EstimatePrefillDetail>;
      if (customEvent.detail?.service) {
        setServiceRequired(customEvent.detail.service);
      }
      if (customEvent.detail?.city) {
        setCityZip(customEvent.detail.city);
      }
    };

    window.addEventListener(ESTIMATE_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(ESTIMATE_PREFILL_EVENT, onPrefill);
  }, []);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    setErrorMsg("");
    const validPhotos: PhotoPreview[] = [];

    for (const file of selected) {
      if (photos.length + validPhotos.length >= 5) {
        setErrorMsg("You can attach up to 5 project photos.");
        break;
      }
      if (!file.type.startsWith("image/")) {
        setErrorMsg(`"${file.name}" is not a valid image file.`);
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg(`"${file.name}" exceeds the 5MB limit per photo.`);
        continue;
      }
      validPhotos.push({
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (validPhotos.length > 0) {
      setPhotos((prev) => [...prev, ...validPhotos]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (cityZip.trim().length < 2) {
      setErrorMsg("Please enter your property city or ZIP code.");
      return;
    }

    setSubmitting(true);

    try {
      const payload = new FormData();
      payload.set("fullName", fullName.trim());
      payload.set("phone", phone.trim());
      payload.set("email", email.trim());
      payload.set("cityZip", cityZip.trim());
      payload.set("serviceRequired", serviceRequired);
      payload.set("description", description.trim());
      payload.set("company_website", honeypot);
      payload.set("renderedAt", String(renderedAtRef.current || Date.now() - 3000));
      payload.set("interactionToken", `atts-${Date.now().toString(36)}`);

      for (const p of photos) {
        payload.append("photos", p.file);
      }

      const res = await fetch("/api/estimate", {
        method: "POST",
        body: payload,
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Could not submit your estimate request. Please try calling us directly."
        );
        return;
      }

      trackEstimateFormSubmitted(serviceRequired, photos.length);
      setSuccessMsg(
        data.message ||
          "Thank you for contacting All Terrain Tree Service Inc. Your request has been received. Our team will get in touch with you."
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setCityZip("");
      setDescription("");
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
      setPhotos([]);
    } catch {
      setErrorMsg(
        "Network error submitting the form. Please try calling or messaging on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="estimate-heading"
      className="bg-gradient-to-br from-[#0C2318] via-[#102D20] to-[#173F2B] text-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Options */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
              <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
              <span>Contact &amp; Free Estimate</span>
            </div>
            <h2
              id="estimate-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight"
            >
              GET YOUR FREE TREE SERVICE ESTIMATE TODAY!
            </h2>
            <div className="space-y-3 text-base sm:text-lg text-[#DFE7E1] leading-relaxed">
              <p className="font-semibold text-white">
                Have a tree removal, trimming or cleanup project?
              </p>
              <p>
                All Terrain Tree Service Inc. is ready to help. Tell us a little about your project and our team will get in touch with you.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => trackPhoneClick("contact_section")}
                aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
                className="flex items-center justify-between gap-4 rounded-xl bg-white/8 p-4 border border-white/15 hover:border-[#F28C28] hover:bg-white/12 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F28C28] text-[#0C2318]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#D6E0D8]">
                      Speak With Our Team
                    </span>
                    <span className="font-heading text-lg font-bold text-white">
                      CALL NOW
                    </span>
                  </div>
                </div>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("contact_section")}
                className="flex items-center gap-4 rounded-xl bg-white/8 p-4 border border-white/15 hover:border-[#25D366] hover:bg-white/12 transition-all duration-200"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-[#072312]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#25D366]">
                    WhatsApp
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-white">
                    Message Us for a Fast Estimate
                  </span>
                </div>
              </a>

              {BUSINESS_INFO.verifiedEmail && (
                <a
                  href={`mailto:${BUSINESS_INFO.verifiedEmail}`}
                  onClick={() => trackEmailClick("contact_section")}
                  className="flex items-center gap-4 rounded-xl bg-white/8 p-4 border border-white/15 hover:border-white/35 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#D6E0D8]">
                      Email
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-white break-all">
                      {BUSINESS_INFO.verifiedEmail}
                    </span>
                  </div>
                </a>
              )}
            </div>

            <div className="pt-2 space-y-2 text-sm text-[#D6E0D8]">
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                <span>24/7 Emergency Service Available</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.credentials} · {BUSINESS_INFO.licenseLabel}
                </span>
              </p>
            </div>
          </div>

          {/* Right Column: Clean White Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 sm:p-9 text-[#252525] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]">
              {successMsg ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-10 text-center space-y-5"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#173F2B]/10 text-[#173F2B]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#173F2B]">
                    Estimate Request Received
                  </h3>
                  <p className="text-base text-[#252525] max-w-lg mx-auto leading-relaxed">
                    {successMsg}
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      onClick={() => trackPhoneClick("form_success_state")}
                      aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#173F2B] px-6 py-3 text-sm font-bold text-white hover:bg-[#0C2318]"
                    >
                      <Phone className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                      <span>CALL NOW</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSuccessMsg("");
                        renderedAtRef.current = Date.now();
                      }}
                      className="rounded-lg border border-[#D8D2C5] px-5 py-3 text-sm font-semibold text-[#252525] hover:bg-[#F4F1E8] cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#ECE7DC] pb-4">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#173F2B]">
                      Request a Free Estimate
                    </h3>
                    <p className="text-sm text-[#6B7280] mt-1">
                      Tell us about your project and we will follow up promptly.
                    </p>
                  </div>

                  {/* Silent honeypot spam trap */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                  >
                    <label htmlFor="company_website">Company Website</label>
                    <input
                      id="company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="estimate-full-name"
                        className="block text-sm font-semibold text-[#173F2B] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="estimate-full-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-lg border border-[#D4CEC0] bg-[#FAF8F3]/50 px-4 py-3 text-base text-[#252525] placeholder:text-[#6B7280]/70 focus:border-[#173F2B] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="estimate-phone"
                        className="block text-sm font-semibold text-[#173F2B] mb-1.5"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="estimate-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="Your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-[#D4CEC0] bg-[#FAF8F3]/50 px-4 py-3 text-base text-[#252525] placeholder:text-[#6B7280]/70 focus:border-[#173F2B] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="estimate-email"
                        className="block text-sm font-semibold text-[#173F2B] mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="estimate-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-[#D4CEC0] bg-[#FAF8F3]/50 px-4 py-3 text-base text-[#252525] placeholder:text-[#6B7280]/70 focus:border-[#173F2B] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="estimate-city-zip"
                        className="block text-sm font-semibold text-[#173F2B] mb-1.5"
                      >
                        Property City / ZIP Code <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="estimate-city-zip"
                        name="cityZip"
                        type="text"
                        required
                        autoComplete="postal-code"
                        placeholder="Sacramento, CA 95814"
                        value={cityZip}
                        onChange={(e) => setCityZip(e.target.value)}
                        className="w-full rounded-lg border border-[#D4CEC0] bg-[#FAF8F3]/50 px-4 py-3 text-base text-[#252525] placeholder:text-[#6B7280]/70 focus:border-[#173F2B] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="estimate-service"
                      className="block text-sm font-semibold text-[#173F2B] mb-1.5"
                    >
                      Service Required <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="estimate-service"
                      name="serviceRequired"
                      value={serviceRequired}
                      onChange={(e) =>
                        setServiceRequired(e.target.value as ServiceOption)
                      }
                      className="w-full rounded-lg border border-[#D4CEC0] bg-[#FAF8F3]/50 px-4 py-3 text-base font-medium text-[#252525] focus:border-[#173F2B] focus:bg-white focus:outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="estimate-description"
                      className="block text-sm font-semibold text-[#173F2B] mb-1.5"
                    >
                      Describe Your Project
                    </label>
                    <textarea
                      id="estimate-description"
                      name="description"
                      rows={4}
                      placeholder="Tree location, approximate height, proximity to buildings or utility lines, and cleanup requirements..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full rounded-lg border border-[#D4CEC0] bg-[#FAF8F3]/50 px-4 py-3 text-base text-[#252525] placeholder:text-[#6B7280]/70 focus:border-[#173F2B] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="estimate-photos"
                      className="block text-sm font-semibold text-[#173F2B] mb-1.5"
                    >
                      Upload Project Photos (Optional)
                    </label>
                    <label
                      htmlFor="estimate-photos"
                      className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CFC7B7] bg-[#FAF8F3] px-4 py-5 text-center hover:border-[#173F2B] transition-colors cursor-pointer"
                    >
                      <Upload className="h-5 w-5 text-[#173F2B] mb-1.5" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#173F2B]">
                        Add photos of your trees or yard
                      </span>
                      <span className="text-xs text-[#6B7280] mt-0.5">
                        Up to 5 images (max 5MB each)
                      </span>
                      <input
                        ref={fileInputRef}
                        id="estimate-photos"
                        name="photos"
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                    </label>

                    {photos.length > 0 && (
                      <div className="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                        {photos.map((item, idx) => (
                          <div
                            key={`${item.file.name}-${idx}`}
                            className="relative aspect-square overflow-hidden rounded-lg border border-[#D4CEC0] bg-[#F4F1E8]"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.previewUrl}
                              alt={`Uploaded tree project photo ${idx + 1}`}
                              className="h-full w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removePhoto(idx)}
                              aria-label={`Remove photo ${item.file.name}`}
                              className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/75 text-white hover:bg-red-600 cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-6 py-4 text-base font-bold text-[#0C2318] shadow-[0_10px_24px_-8px_rgba(242,140,40,0.45)] hover:bg-[#DC7814] disabled:opacity-70 transition-all duration-200 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        <span>SENDING REQUEST...</span>
                      </>
                    ) : (
                      <span>REQUEST MY FREE ESTIMATE</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
