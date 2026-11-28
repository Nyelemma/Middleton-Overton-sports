"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/site";

/*
 * Same behaviour as the original form: it opens the visitor's email app addressed to the club
 * (mailto) with a prefilled subject/body. The original had no club inbox configured, so it shows
 * a hint instead. Set `contactEmail` in src/site.ts to switch it on.
 */
export function ContactForm() {
  const clubEmail = site.contactEmail.trim();
  const [hint, setHint] = useState<{ text: React.ReactNode; tone: "muted" | "error" }>({
    tone: "muted",
    text: clubEmail ? (
      "Messages open in your email app addressed to the club."
    ) : (
      <>
        Club inbox: not configured yet — add your address in <code>src/site.ts</code> (<code>contactEmail</code>),
        or contact us on Facebook or Instagram.
      </>
    ),
  });
  const [missing, setMissing] = useState<string[]>([]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const empty = [!name && "name", !from && "email", !message && "message"].filter(Boolean) as string[];
    setMissing(empty);
    if (empty.length) return;

    if (!clubEmail) {
      setHint({
        tone: "error",
        text: "Club email is not set yet. Add contactEmail in src/site.ts, or message us on Facebook or Instagram.",
      });
      return;
    }
    const subject = encodeURIComponent("Website enquiry from " + name);
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + from + "\n\n" + message);
    window.location.href = "mailto:" + clubEmail + "?subject=" + subject + "&body=" + body;
  }

  const field = (id: string, label: string, el: React.ReactNode) => (
    <div className="group">
      <label htmlFor={`contact-${id}`} className="eyebrow block text-subtle transition-colors group-focus-within:text-sky-bright">
        {label}
      </label>
      {el}
      {missing.includes(id) && (
        <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-[#ff8fa3]">
          Please fill in this field.
        </p>
      )}
    </div>
  );

  return (
    <form id="contact-form" noValidate onSubmit={onSubmit} className="space-y-7">
      {field(
        "name",
        "Your name",
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="field"
          aria-invalid={missing.includes("name") || undefined}
          aria-describedby={missing.includes("name") ? "contact-name-error" : undefined}
        />,
      )}
      {field(
        "email",
        "Your email",
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field"
          aria-invalid={missing.includes("email") || undefined}
          aria-describedby={missing.includes("email") ? "contact-email-error" : undefined}
        />,
      )}
      {field(
        "message",
        "Message",
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="field resize-y"
          aria-invalid={missing.includes("message") || undefined}
          aria-describedby={missing.includes("message") ? "contact-message-error" : undefined}
        />,
      )}
      <div className="flex flex-wrap items-center gap-5">
        <button className="btn btn-primary" type="submit" id="contact-submit">
          <span>Send message</span>
        </button>
      </div>
      <p
        id="contact-email-hint"
        role="status"
        className={`text-sm ${hint.tone === "error" ? "text-[#ff8fa3]" : "text-subtle"} [&_code]:rounded [&_code]:bg-ink/10 [&_code]:px-1 [&_code]:text-[0.85em]`}
      >
        {hint.text}
      </p>
    </form>
  );
}
