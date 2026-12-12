"use client";

import {useState} from "react";
import {trackContactForm} from "@/lib/gtag";
import {SITE} from "@/lib/site";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "");
    const message = String(formData.get("message") || "");

    trackContactForm();

    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setOpened(true);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Your email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="cf-subject">Subject</label>
        <input id="cf-subject" name="subject" type="text" required />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={6} required />
      </div>
      <p className="form-note">
        This opens a pre-filled message in your email app for you to send.
      </p>
      <button type="submit" className="button">
        Open in email app
      </button>
      <p className="form-status" role="status">
        {opened &&
          `Your email app should now be open with the message ready to send. If it did not open, write to ${SITE.email} directly.`}
      </p>
    </form>
  );
}
