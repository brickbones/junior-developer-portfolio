"use client";

import { useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "selected">("idle");
  const addressRef = useRef<HTMLSpanElement>(null);

  function selectAddress() {
    const node = addressRef.current;
    if (!node) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }

  async function copy() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      // Clipboard API blocked (permissions or an insecure context): select the
      // address and try the older copy command instead.
      selectAddress();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
    }
    // If nothing worked the address stays selected, ready for Ctrl/Cmd+C.
    setStatus(copied ? "copied" : "selected");
    setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <div className="copy-email">
      <span ref={addressRef} className="copy-email-address">
        {email}
      </span>
      <button type="button" className="btn-secondary" onClick={copy}>
        {status === "copied" ? "Copied" : "Copy email"}
      </button>
      <span className="copy-email-status label-sm muted" role="status">
        {status === "copied" && "Copied to your clipboard."}
        {status === "selected" && "Address selected. Press Ctrl+C or ⌘C to copy."}
      </span>
    </div>
  );
}
