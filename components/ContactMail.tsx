"use client";
import { useState } from "react";
import s from "./site.module.css";

const EMAIL = "arkau.studio@gmail.com";

export default function ContactMail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <>
      <button type="button" className={s.mail} onClick={copy}>{EMAIL}</button>
      <p className={s.kicker} role="status" style={{ marginTop: 16 }}>{copied ? "Copied to clipboard" : "Click the address to copy it"}</p>
      <p className={s.clinks}>
        <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`} target="_blank" rel="noopener noreferrer">Write in Gmail</a>
        <a href={`mailto:${EMAIL}`}>Open in mail app</a>
      </p>
    </>
  );
}
