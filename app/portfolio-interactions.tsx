"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { FormEvent } from "react";

export function ContactForm({ email }: { email: string }) {
  const t = useTranslations("Contact");
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = `${data.get("firstName")} ${data.get("lastName")}`;
    const phone = data.get("phone");
    const body = [
      String(data.get("message")),
      "",
      name,
      String(data.get("email")),
      phone ? String(phone) : "",
    ].join("\r\n");
    const subject = encodeURIComponent(String(data.get("subject")));

    window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return (
    <form className="contact-form" action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={submit} onInput={() => setPrepared(false)}>
      <input aria-label={t("firstName")} placeholder={t("firstName")} name="firstName" autoComplete="given-name" required />
      <input aria-label={t("lastName")} placeholder={t("lastName")} name="lastName" autoComplete="family-name" required />
      <input aria-label={t("phone")} placeholder={t("phone")} name="phone" type="tel" autoComplete="tel" />
      <input aria-label={t("subject")} placeholder={t("subject")} name="subject" required />
      <input className="form-wide" aria-label={t("email")} placeholder={t("email")} name="email" type="email" autoComplete="email" required />
      <textarea className="form-wide" aria-label={t("message")} placeholder={t("message")} name="message" rows={4} required />
      <button className="form-wide" type="submit">{t("submit")}</button>
      {prepared && <p className="form-wide form-status" role="status">{t("draft")}</p>}
    </form>
  );
}
