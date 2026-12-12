"use client";

import {useEffect, useState} from "react";
import {GA_TRACKING_ID} from "@/lib/gtag";

const STORAGE_KEY = "cookie-consent";

function readConsent(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveConsent(value: "accepted" | "declined") {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage unavailable (private mode); the choice applies to this visit only.
  }
}

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Google Analytics is the only thing that sets cookies. Vercel Analytics
    // is cookieless, so the notice is only needed when GA is configured.
    if (GA_TRACKING_ID && !readConsent()) {
      setShow(true);
    }
  }, []);

  const choose = (value: "accepted" | "declined") => {
    saveConsent(value);
    setShow(false);
    window.gtag?.("consent", "update", {
      analytics_storage: value === "accepted" ? "granted" : "denied",
    });
  };

  if (!show) return null;

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <p>
        This site uses analytics cookies to understand which pages are read.
        You can accept or decline them.
      </p>
      <div className="cookie-actions">
        <button
          type="button"
          className="cookie-decline"
          onClick={() => choose("declined")}
        >
          Decline
        </button>
        <button
          type="button"
          className="cookie-accept"
          onClick={() => choose("accepted")}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
