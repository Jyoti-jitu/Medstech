"use client";

import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

const fieldClass = "w-full min-h-11 rounded-lg border border-brand-border bg-white px-3 py-2 text-base";
const labelClass = "mb-1.5 block text-sm font-medium text-brand-charcoal";

interface ContactFormProps {
  onOpenConsultation?: () => void;
  defaultService?: string;
}

export default function ContactForm({ onOpenConsultation, defaultService }: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService || "Doctor Website");
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (honeypot) {
      setIsSubmitted(true);
      return;
    }

    if (!fullName || !email || !phone || !service) {
      setErrorMessage("Please complete all required fields (*).");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          organization,
          email,
          phone,
          service,
          budget,
          description,
          type: "enquiry",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Couldn’t send your message. Please try again.");
      }

      setSubmittedId(data.enquiryId || "");
      setIsSubmitted(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Couldn’t send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFullName("");
    setOrganization("");
    setEmail("");
    setPhone("");
    setBudget("");
    setDescription("");
    setSubmittedId("");
  };

  return (
    <section id="contact" className="site-container py-12 sm:py-16" aria-labelledby="contact-heading">
      <h1 id="contact-heading" className="mb-7 text-4xl font-semibold tracking-tight">Contact us</h1>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-xl border border-brand-border bg-brand-lightgrey/60 p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold">Contact details</h2>
          <ul className="space-y-4 text-sm leading-relaxed text-brand-muted">
            <li className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {COMPANY_INFO.phones.map((phone) => (
                  <a key={phone} href={`tel:+91${phone}`} className="whitespace-nowrap hover:underline">+91 {phone}</a>
                ))}
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="break-words hover:underline">{COMPANY_INFO.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
              <span>{COMPANY_INFO.officeHours}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
              <div>
                <p>{COMPANY_INFO.address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-red hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            <a href={`https://wa.me/91${COMPANY_INFO.phones[0]}`} target="_blank" rel="noopener noreferrer" className="text-link">WhatsApp us</a>
            {onOpenConsultation && <button type="button" onClick={onOpenConsultation} className="text-link">Request a call</button>}
          </div>
        </div>

        <div className="rounded-xl border border-brand-border p-5 sm:p-6">
          {isSubmitted ? (
            <div className="space-y-3">
              <div role="status">
                <h2 className="text-xl font-semibold">Message sent</h2>
                {submittedId && <p className="mt-2 text-sm text-brand-muted">Your reference is <strong>{submittedId}</strong>.</p>}
              </div>
              <button type="button" onClick={handleReset} className="premium-button button-outline">Send another message</button>
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold">Send a message</h2>
              <p className="mb-5 mt-1 text-sm text-brand-muted">Fields marked * are required.</p>
              {errorMessage && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="website_url_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  hidden
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="contact-name">Full name *</label>
                    <input id="contact-name" name="fullName" autoComplete="name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className={fieldClass} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="contact-email">Email *</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="contact-phone">Phone *</label>
                    <input id="contact-phone" name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="contact-service">Service *</label>
                    <select id="contact-service" name="service" value={service} onChange={(e) => setService(e.target.value)} className={fieldClass}>
                      <option value="Doctor Website">Doctor website</option>
                      <option value="Clinical Management System">Clinic management</option>
                      <option value="Hospital Management System">Hospital management</option>
                      <option value="Customized Website">Healthcare website</option>
                      <option value="Android Application">Android app</option>
                      <option value="iOS Application">iOS app</option>
                      <option value="R&D Project">Healthcare research</option>
                      <option value="Other Services">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" name="description" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className={fieldClass} />
                </div>

                <details className="text-sm">
                  <summary className="cursor-pointer py-2 font-medium text-brand-red hover:underline">Add organization or budget</summary>
                  <div className="mt-2 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="contact-organization">Organization</label>
                      <input id="contact-organization" name="organization" autoComplete="organization" value={organization} onChange={(e) => setOrganization(e.target.value)} className={fieldClass} />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="contact-budget">Budget</label>
                      <select id="contact-budget" name="budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={fieldClass}>
                        <option value="">Select a range</option>
                        <option value="$1,000 - $3,000">$1,000–$3,000</option>
                        <option value="$3,000 - $8,000">$3,000–$8,000</option>
                        <option value="$8,000 - $20,000">$8,000–$20,000</option>
                        <option value="$20,000+">$20,000+</option>
                        <option value="Undetermined">Undecided</option>
                      </select>
                    </div>
                  </div>
                </details>

                <button type="submit" className="premium-button button-teal disabled:cursor-wait disabled:opacity-70" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : "Send message"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
