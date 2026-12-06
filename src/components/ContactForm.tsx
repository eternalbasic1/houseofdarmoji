"use client";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Loader2 } from "lucide-react";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!key) {
      const subject = encodeURIComponent("New message from houseofdarmoji.com");
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
      );
      window.location.href = `mailto:support@houseofdarmoji.com?subject=${subject}&body=${body}`;
      return;
    }
    setState("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: key,
          subject: "New message from houseofdarmoji.com",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: Boolean(data.get("botcheck")),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Submission failed");
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }
  return (
    <div className="surface contact-form-panel">
      {state === "sent" ? (
        <div className="form-success" role="status">
          <CheckCircle2 size={36} />
          <h3>Message Received</h3>
          <p>Thank you for reaching out. We will get back to you shortly.</p>
          <button
            className="button button-secondary"
            onClick={() => setState("idle")}
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="contact-form">
          <div className="form-intro">
            <h3>Start a conversation</h3>
            <p>Tell us about your idea, opportunity, or collaboration.</p>
          </div>
          <div className="form-row">
            <label htmlFor="contact-name">
              Your Name
              <input
                id="contact-name"
                name="name"
                placeholder="Your full name"
                autoComplete="name"
                required
                maxLength={120}
              />
            </label>
            <label htmlFor="contact-email">
              Email Address
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label htmlFor="contact-message">
            Message
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              placeholder="Tell us what you have in mind…"
              required
              maxLength={5000}
            />
          </label>
          <input
            className="honeypot"
            name="botcheck"
            type="checkbox"
            tabIndex={-1}
            aria-hidden="true"
          />
          <p className="form-feedback" role="status" aria-live="polite">
            {state === "error"
              ? "Something went wrong. Please try emailing us directly at support@houseofdarmoji.com"
              : !key
                ? "Your message will open in your email app, ready for you to send."
                : ""}
          </p>
          <button className="button form-submit" disabled={state === "sending"}>
            {state === "sending" ? (
              <>
                <Loader2 className="loading-icon" size={18} />
                Sending…
              </>
            ) : (
              <>
                <Mail size={18} />
                {key ? "Send Message" : "Continue in email"}
              </>
            )}
          </button>
          <p className="form-note">
            Prefer email?{" "}
            <a href="mailto:support@houseofdarmoji.com">
              support@houseofdarmoji.com
            </a>
          </p>
        </form>
      )}
    </div>
  );
}
