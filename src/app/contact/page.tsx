import type {Metadata} from "next";
import ContactForm from "../components/ContactForm";
import {SITE} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Victoria Paintsil about research, speaking or collaboration on artificial intelligence and international dispute resolution.",
  alternates: {canonical: "/contact"},
};

export default function Contact() {
  return (
    <div className="wrap">
      <header className="page-title">
        <h1>Contact</h1>
        <p>
          I welcome correspondence from practitioners, academics, arbitral
          institutions and researchers working on AI or international dispute
          resolution.
        </p>
      </header>

      <section className="row" aria-labelledby="email-heading">
        <h2 id="email-heading" className="row-head">
          Email
        </h2>
        <div className="row-body">
          <p className="contact-email">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <p>
            You can also find me on{" "}
            <a href={SITE.linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
            .
          </p>
        </div>
      </section>

      <section className="row" aria-labelledby="form-heading">
        <h2 id="form-heading" className="row-head">
          Write a message
        </h2>
        <div className="row-body">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
