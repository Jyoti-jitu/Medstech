"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Calendar, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  essentialOnly?: boolean;
}

export default function ConsultationModal({ isOpen, onClose, defaultService, essentialOnly = false }: ConsultationModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [service, setService] = useState(defaultService || "Doctor Website");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("10:00 AM");
  const [notes, setNotes] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    setIsSubmitted(false);
    setErrorMsg("");
    dialog?.showModal();
    dialog?.querySelector<HTMLInputElement>('input')?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          organization,
          service,
          scheduledDate: essentialOnly ? undefined : scheduledDate,
          scheduledTime: essentialOnly ? undefined : scheduledTime,
          notes,
          type: "consultation",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to send your request. Please try again.");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFullName("");
    setEmail("");
    setPhone("");
    setOrganization("");
    setNotes("");
    onClose();
  };

  return (
    <dialog ref={dialogRef} aria-labelledby="consultation-title" onCancel={(event) => { event.preventDefault(); onClose(); }} className="consultation-dialog m-auto w-[calc(100%-2rem)] max-w-xl max-h-[90dvh] overflow-y-auto rounded-2xl p-0 bg-white shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm">
      <div 
        className="relative bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-brand-border/80 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-brand-muted hover:text-brand-charcoal hover:bg-brand-lightgrey transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 id="consultation-title" tabIndex={-1} ref={(node) => node?.focus()} className="text-2xl font-bold text-brand-charcoal">Request received</h3>
            <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-semibold text-brand-charcoal">{fullName}</span>. Your request has been saved for our team to review. We’ll follow up at <span className="font-semibold text-brand-charcoal">{email}</span>.{!essentialOnly && " Your preferred time is not yet confirmed."}
            </p>
            <div className="bg-brand-lightgrey rounded-xl p-4 text-xs text-brand-charcoal text-left max-w-sm mx-auto space-y-1">
              <div className="font-bold text-brand-red">Summary:</div>
              <div>Service: {service}</div>
              {!essentialOnly && scheduledDate && <div>Preferred Date: {scheduledDate} at {scheduledTime}</div>}
              <div>Organization: {organization || "Individual Practitioner"}</div>
            </div>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl bg-brand-charcoal text-white text-sm font-semibold hover:bg-brand-darker transition-colors"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h3 id="consultation-title" className="text-2xl font-semibold text-brand-charcoal tracking-tight pr-8">
              Discuss your project
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed">
              Tell us what you have in mind. We’ll use your contact details to follow up about your project.
            </p>

            {errorMsg && (
              <div role="alert" className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="consultation-fullName" className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Your Full Name *
                  </label>
                  <input id="consultation-fullName" name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Rajesh Khanna"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="consultation-organization" className="block text-xs font-semibold text-brand-charcoal mb-1">
                    {essentialOnly ? "Clinic name (optional)" : "Clinic / Hospital / Organization"}
                  </label>
                  <input id="consultation-organization" name="organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Apex Heart Centre"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="consultation-email" className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Work Email *
                  </label>
                  <input id="consultation-email" name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@clinic.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="consultation-phone" className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input id="consultation-phone" name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="consultation-service" className="block text-xs font-semibold text-brand-charcoal mb-1">
                  Service of Interest *
                </label>
                <select id="consultation-service" name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                >
                  <option value="Doctor Website">Doctor portfolio website</option>
                  <option value="Clinical Management System">Clinic management software</option>
                  {!essentialOnly && <>
                  <option value="Hospital Management System">Hospital Management System (HMS)</option>
                  <option value="Customized Website">Customized Healthcare Website</option>
                  <option value="Android Application">Android Mobile Application</option>
                  <option value="iOS Application">iOS Mobile Application</option>
                  <option value="R&D Project">Research & Development (AI / Imaging)</option>
                  <option value="Healthcare Digital Transformation">Healthcare Digital Transformation</option>
                  </>}
                  <option value="Other Healthcare IT Services">{essentialOnly ? "Help me choose" : "Other Healthcare IT Services"}</option>
                </select>
              </div>

              {!essentialOnly && <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="consultation-scheduledDate" className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Preferred Date
                  </label>
                  <input id="consultation-scheduledDate" name="scheduledDate"
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-brand-border text-xs focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="consultation-scheduledTime" className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Preferred Time (IST)
                  </label>
                  <select id="consultation-scheduledTime" name="scheduledTime"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                  >
                    <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                    <option value="11:30 AM">11:30 AM - 12:30 PM</option>
                    <option value="02:30 PM">02:30 PM - 03:30 PM</option>
                    <option value="04:30 PM">04:30 PM - 05:30 PM</option>
                    <option value="06:00 PM">06:00 PM - 07:00 PM</option>
                  </select>
                </div>
              </div>}

              <div>
                <label htmlFor="consultation-notes" className="block text-xs font-semibold text-brand-charcoal mb-1">
                  What do you need? (optional)
                </label>
                <textarea id="consultation-notes" name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your clinic size, current pain points, or timeline..."
                  className="w-full px-3.5 py-2 rounded-xl border border-brand-border text-xs focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all"
                ></textarea>
              </div>

              <p className="text-xs text-brand-muted leading-relaxed">Please share business requirements only. Do not include patient records or medical information.</p>
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-brand-red hover:bg-brand-darkred text-white text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending request...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Send enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </dialog>
  );
}
