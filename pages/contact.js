import { useState } from "react";
import Head from "next/head";
import styles from "@/styles/Contact.module.css";
import { profile } from "@/data/profile";

// Contact page -> "/contact"
// The form sends the message to our own API route: pages/api/contact.js
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  // "idle" | "sending" | "sent" | "error"
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setError(data.error);
        return;
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError("The message could not be sent. Try again later.");
    }
  };

  return (
    <>
      <Head>
        <title>{`Contact | ${profile.name}`}</title>
      </Head>

      <h1 className="page-title">Contact</h1>
      <p className="lead">A question, a project or just to say hello? Send me a message.</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Name
          <input
            className={styles.input}
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
        <label className={styles.label}>
          Email
          <input
            className={styles.input}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>
        <label className={styles.label}>
          Message
          <textarea
            className={styles.input}
            name="message"
            rows={6}
            value={form.message}
            onChange={handleChange}
            required
          />
        </label>

        <button className={styles.button} type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send"}
        </button>

        {status === "sent" && (
          <p className={styles.success}>Thanks, your message was sent! I&apos;ll answer you soon.</p>
        )}
        {status === "error" && <p className={styles.error}>{error}</p>}
      </form>
    </>
  );
}
