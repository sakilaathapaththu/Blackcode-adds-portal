"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { GOOGLE_CLIENT_ID } from "@/config/site";

export default function GoogleButton({ onCredential }) {
  const ref = useRef(null);
  const callback = useRef(onCredential);
  useEffect(() => {
    callback.current = onCredential;
  });

  // without this, a blocked or slow Google script leaves a silent empty gap
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setUnavailable(!window.google?.accounts?.id), 8000);
    return () => clearTimeout(id);
  }, []);

  const render = () => {
    const gsi = window.google?.accounts?.id;
    if (!gsi || !ref.current) return;
    gsi.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (res) => callback.current(res?.credential),
      ux_mode: "popup",
    });
    setUnavailable(false); // it may arrive after the message was shown
    ref.current.innerHTML = "";
    gsi.renderButton(ref.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "continue_with",
      width: Math.min(400, Math.max(220, ref.current.offsetWidth)),
    });
  };

  return (
    <>
      {/* onReady also fires when the script is already loaded */}
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onReady={render}
      />
      <div ref={ref} className="flex min-h-11 justify-center" />
      {unavailable && (
        <p role="status" className="text-center text-sm text-muted-foreground">
          Google sign-in could not load. Check your connection and refresh the page.
        </p>
      )}
    </>
  );
}
