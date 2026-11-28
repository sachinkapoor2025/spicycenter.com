"use client";

import { useMemo, useState, type FormEvent } from "react";
import { EVENT_TYPES } from "@spicycorner/shared";
import { ApiError, api } from "@/lib/api";
import { getOrCreateSessionId } from "@/lib/session";
import { trackEnquiryEvent } from "@/lib/track";
import { whatsappChatUrl } from "@/lib/site";
import { EMAIL_INPUT_PATTERN, EMAIL_INPUT_TITLE, isStrictEmail } from "@/lib/email";
const fieldClass = "mt-1 w-full min-h-11 rounded-lg border border-[#e6d5bc] bg-white px-3 py-2 text-base";

export function RfqForm({
  products,
  defaultProduct = "",
}: {
  products: readonly string[];
  defaultProduct?: string;
}) {
  const [product, setProduct] = useState(defaultProduct);
  const [destinationCountry, setDestinationCountry] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [reference, setReference] = useState("");

  const options = useMemo(() => [...new Set(products.filter(Boolean))].sort((a, b) => a.localeCompare(b)), [products]);

  function markStarted() {
    if (started) return;
    setStarted(true);
    trackEnquiryEvent(EVENT_TYPES.ENQUIRY_FORM_START, { form: "sourcing-rfq" });
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const digits = phone.replace(/\D/g, "");
    if (!name.trim() || !product.trim()) {
      setError("Please enter your name and the product.");
      trackEnquiryEvent(EVENT_TYPES.ENQUIRY_VALIDATION_ERROR, { form: "sourcing-rfq" });
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setError("Please enter a business email or a WhatsApp number.");
      return;
    }
    if (email.trim() && !isStrictEmail(email.trim())) {
      setError("Please enter a valid business email.");
      return;
    }
    if (phone.trim() && (digits.length < 8 || digits.length > 15)) {
      setError("Please enter a valid phone number with the country code.");
      return;
    }
    setLoading(true);
    try {
      const sessionId = getOrCreateSessionId();
      const result = await api<{ leadId?: string }>("/leads", {
        method: "POST",
        sessionId,
        body: JSON.stringify({
          sessionId,
          name: name.trim(),
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
          page: window.location.pathname,
          source: "sourcing-rfq",
          metadata: {
            product: product.trim(),
            destinationCountry: destinationCountry.trim(),
            packaging: "As per requirement and availability",
            message: notes.trim(),
            website,
          },
        }),
      });
      trackEnquiryEvent(EVENT_TYPES.ENQUIRY_FORM_SUBMIT, { form: "sourcing-rfq", product: product.trim() });
      setReference(result.leadId ?? "");
      setDone(true);
    } catch (err) {
      const savedId = err instanceof ApiError && err.body && typeof err.body === "object" && "leadId" in err.body
        ? String((err.body as { leadId?: string }).leadId ?? "")
        : "";
      if (savedId) {
        setReference(savedId);
        setError(err instanceof Error ? err.message : "Your requirement was saved, but the email could not be sent.");
        setDone(true);
        return;
      }
      setError(err instanceof Error ? err.message : "Could not send your requirement. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-5 text-green-900">
        <p className="font-semibold">Your requirement has been received.</p>
        {reference ? <p className="mt-2 text-sm font-semibold">Reference: {reference}</p> : null}
        {error ? <p className="mt-2 text-sm">{error}</p> : null}
        <p className="mt-2 text-sm leading-relaxed">
          We will review the details and reply with questions or available supplier options. Specifications, price and availability are confirmed with the selected supplier.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <label className="hidden" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
      <label className="block text-sm">
        Your name
        <input required value={name} onChange={(e) => setName(e.target.value)} onFocus={markStarted} className={fieldClass} />
      </label>
      <label className="block text-sm">
        Product
        <input list="rfq-products" required value={product} onChange={(e) => setProduct(e.target.value)} onFocus={markStarted} className={fieldClass} />
        <datalist id="rfq-products">
          {options.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      </label>
      <label className="block text-sm">
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onFocus={markStarted} pattern={EMAIL_INPUT_PATTERN} title={EMAIL_INPUT_TITLE} className={fieldClass} />
      </label>
      <label className="block text-sm">
        WhatsApp or phone
        <input value={phone} onChange={(e) => setPhone(e.target.value)} onFocus={markStarted} className={fieldClass} />
      </label>
      <label className="block text-sm sm:col-span-2">
        Destination country
        <input value={destinationCountry} onChange={(e) => setDestinationCountry(e.target.value)} className={fieldClass} />
      </label>
      <label className="block text-sm sm:col-span-2">
        Message
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Quantity or any other detail" className={fieldClass} />
      </label>
      <p className="sm:col-span-2 text-sm text-muted">Packaging size will be as per your requirement and availability.</p>
      {error ? <p className="sm:col-span-2 text-sm text-red-700">{error}</p> : null}
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={loading} className="btn-primary w-full sm:!w-auto justify-center px-5 py-3 text-sm font-semibold disabled:opacity-60">
          {loading ? "Sending…" : "Submit Your Requirement"}
        </button>
        <a
          href={whatsappChatUrl("Hello SpicyCenter, I would like to share a spice sourcing requirement.")}
          className="text-sm font-semibold text-nav"
          onClick={() => trackEnquiryEvent(EVENT_TYPES.WHATSAPP_CLICK, { form: "sourcing-rfq" })}
        >
          Or continue on WhatsApp
        </a>
      </div>
    </form>
  );
}
