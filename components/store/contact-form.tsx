"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitted(true);
    toast.success("Thank you! Your message has been received by our Dubai boutique team.");
    setFullName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <input
          type="text"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Full Name *"
          required
          className="h-10 w-full rounded-lg bg-[#FFFDF8] border border-[#D8CEBE] px-3.5 text-sm text-[#1C1712] placeholder:text-[#9E7D45]/75 focus:outline-none focus:border-[#B5945B] transition-colors"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Email Address *"
          required
          className="h-10 w-full rounded-lg bg-[#FFFDF8] border border-[#D8CEBE] px-3.5 text-sm text-[#1C1712] placeholder:text-[#9E7D45]/75 focus:outline-none focus:border-[#B5945B] transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
          className="h-10 w-full rounded-lg bg-[#FFFDF8] border border-[#D8CEBE] px-3.5 text-sm text-[#1C1712] placeholder:text-[#9E7D45]/75 focus:outline-none focus:border-[#B5945B] transition-colors"
        />
        <select
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          required
          className="h-10 w-full rounded-lg bg-[#FFFDF8] border border-[#D8CEBE] px-3.5 text-sm text-[#1C1712] focus:outline-none focus:border-[#B5945B] transition-colors"
        >
          <option value="" disabled className="bg-[#FFFDF8] text-[#9E7D45]">
            Subject *
          </option>
          <option value="General Inquiry" className="bg-[#FFFDF8] text-[#1C1712]">
            General Inquiry
          </option>
          <option value="Styling Advice" className="bg-[#FFFDF8] text-[#1C1712]">
            Styling Advice
          </option>
          <option value="Custom Orders & Gifts" className="bg-[#FFFDF8] text-[#1C1712]">
            Custom Orders &amp; Gifts
          </option>
          <option value="Order Support" className="bg-[#FFFDF8] text-[#1C1712]">
            Order Support
          </option>
        </select>
      </div>

      <textarea
        rows={3}
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (submitted) setSubmitted(false);
        }}
        placeholder="Your Message *"
        required
        className="w-full rounded-lg bg-[#FFFDF8] border border-[#D8CEBE] p-3.5 text-sm text-[#1C1712] placeholder:text-[#9E7D45]/75 focus:outline-none focus:border-[#B5945B] transition-colors resize-none"
      />

      <div className="flex items-center gap-4 pt-1 flex-wrap">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C6A778] hover:bg-[#B5945B] text-[#1C1712] font-semibold text-sm tracking-wide transition-colors cursor-pointer shadow-sm"
        >
          <span>Send Message</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        {submitted && (
          <span className="inline-flex items-center gap-1.5 text-xs text-[#9E7D45]">
            <CheckCircle2 className="h-4 w-4" />
            <span>Message sent! We&apos;ll reply shortly.</span>
          </span>
        )}
      </div>
    </form>
  );
}
