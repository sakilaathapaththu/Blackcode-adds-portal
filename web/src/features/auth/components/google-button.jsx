"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { GOOGLE_CLIENT_ID } from "@/config/site";

export default function GoogleButton({ onCredential }) {
  const ref = useRef(null);
  const callback = useRef(onCredential);
  useEffect(() => {
    callback.current = onCredential;
  });

  const render = () => {
    const gsi = window.google?.accounts?.id;
    if (!gsi || !ref.current) return;
    gsi.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (res) => callback.current(res?.credential),
      ux_mode: "popup",
    });
    ref.current.innerHTML = "";
    gsi.renderButton(ref.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "continue_with",
      width: Math.min(360, Math.max(220, window.innerWidth - 80)),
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
    </>
  );
}
