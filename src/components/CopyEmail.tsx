"use client";

import { useState } from "react";
import { person } from "@/content";

export function CopyEmail() {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setMessage("Copied");
    } catch {
      setMessage("Could not copy. Please select the address.");
    }
    setTimeout(() => setMessage(""), 2500);
  }

  return (
    <span className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="label rounded-[2px] border border-line-strong px-3 py-2 transition-[scale,border-color] duration-150 ease-out hover:border-ink active:scale-[.97]"
      >
        Copy address
      </button>
      <span role="status" className="label text-muted">
        {message}
      </span>
    </span>
  );
}
