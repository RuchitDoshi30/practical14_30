"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";

type Status = { type: "idle" } | { type: "submitting" } | { type: "success" } | { type: "error"; message: string };

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ type: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, interests }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Request failed");
      }
      setStatus({ type: "success" });
      setName("");
      setEmail("");
      setMessage("");
      setInterests([]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setStatus({ type: "error", message: msg });
    }
  }

  function toggleInterest(i: string) {
    setInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  }

  const devInterests = [
    "Frontend",
    "Backend",
    "Cloud Architecture",
    "Consulting",
    "Open Source",
    "Full-stack",
    "Performance Tuning",
  ];

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <div className={styles.row}>
        <input
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className={styles.input}
        />
        <input
          placeholder="Your Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={styles.input}
        />
      </div>
      <div className={styles.interests}>
        {devInterests.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => toggleInterest(i)}
            className={`${styles.pill} ${interests.includes(i) ? styles.active : ""}`}
            aria-pressed={interests.includes(i)}
          >
            {i}
          </button>
        ))}
      </div>
      <textarea
        placeholder="How can I help you?"
        rows={6}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        className={styles.textarea}
      />
      <button disabled={status.type === "submitting"} type="submit" className={styles.submitBtn}>
        {status.type === "submitting" ? "Connecting..." : "Send Message"}
      </button>
      {status.type === "success" && <p className={styles.success}>Thanks! I&apos;ll be in touch soon.</p>}
      {status.type === "error" && <p className={styles.error}>{status.message}</p>}
    </form>
  );
}
