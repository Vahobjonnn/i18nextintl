"use client";

import { useLocale, useTranslations } from "next-intl";
import { languageLabels, locales } from "../i18n/config";
import { setSiteLocale } from "./locale-action";
import { ContactForm } from "./portfolio-interactions";

function accent(text: React.ReactNode) {
  return <span className="text-[color:var(--accent)]">{text}</span>;
}

export default function Home() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <>
      <div className="sticky top-0 z-40 bg-[var(--dark)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <img src="/portfolio/riead.webp" alt="RIEAD" className="h-10" />

          <div className="order-last flex basis-full justify-center gap-4 text-base sm:order-none sm:basis-auto md:text-lg">
            <p>{t("Navigation.home")}</p>
            <p>{t("Navigation.about")}</p>
            <p>{t("Navigation.contact")}</p>
          </div>

          <select
            value={locale}
            onChange={(e) => setSiteLocale(e.target.value as (typeof locales)[number])}
            className="rounded bg-[var(--alternate)] px-2 py-1 text-base text-[color:var(--white)]"
          >
            {locales.map((language) => (
              <option key={language} value={language}>
                {languageLabels[language].name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-[var(--dark)] text-[color:var(--white)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-[2.375rem]/[1.12] font-bold md:text-[3.875rem]/[1.05]">{t("Hero.name")}</h1>
            <p className="mt-3 text-[1.375rem]/[1.3]">
              {t.rich("Hero.role", { accent: (text) => <span className="text-[color:var(--accent)]">{text}</span> })}
            </p>
            <p className="mt-5 text-[color:var(--muted)]">{t("Hero.description")}</p>
          </div>

          <img  src="/portfolio/image.png" alt={t("Hero.name")} className="mx-auto w-[700px] h-[400px] " />
        </div>
      </div>

      <div className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-10 text-center text-[2rem]/[1.15] font-bold">
            {t.rich("Skills.heading", { accent })}
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-html.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>HTML 5</span><span>90%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[90%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-css.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>CSS 3</span><span>80%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[80%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-tailwind.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>Tailwind CSS</span><span>80%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[80%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-javascript.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>JavaScript</span><span>60%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[60%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-react.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>React</span><span>60%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[60%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-figma.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>Figma</span><span>90%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[90%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-photoshop.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>Adobe Photoshop</span><span>65%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[65%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[var(--alternate)] p-4">
              <img src="/portfolio/skill-illustrator.webp" alt="" className="h-16 w-16" />
              <div className="flex-1">
                <div className="flex justify-between text-base"><span>Adobe Illustrator</span><span>70%</span></div>
                <div className="h-2 rounded-full bg-[var(--panel)]"><div className="h-2 w-[70%] rounded-full bg-[var(--accent)]" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--alternate)] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-10 text-center text-[2rem]/[1.15] font-bold">
            {t.rich("Services.heading", { accent })}
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-[var(--panel)] p-6 text-center shadow">
              <h3 className="text-[1.375rem]/[1.3] font-semibold">{t("Services.design.title")}</h3>
              <p className="mt-2 text-base text-[color:var(--muted)]">{t("Services.design.description")}</p>
            </div>
            <div className="rounded-2xl bg-[var(--panel)] p-6 text-center shadow">
              <h3 className="text-[1.375rem]/[1.3] font-semibold">{t("Services.development.title")}</h3>
              <p className="mt-2 text-base text-[color:var(--muted)]">{t("Services.development.description")}</p>
            </div>
            <div className="rounded-2xl bg-[var(--panel)] p-6 text-center shadow">
              <h3 className="text-[1.375rem]/[1.3] font-semibold">{t("Services.graphics.title")}</h3>
              <p className="mt-2 text-base text-[color:var(--muted)]">{t("Services.graphics.description")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-10 text-center text-[2rem]/[1.15] font-bold">
            {t.rich("Portfolio.heading", { accent })}
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-2xl shadow">
              <img src="/portfolio/work-1.webp" alt={t("Services.design.title")} className="w-full" />
              <div className="absolute bottom-0 w-full bg-[var(--dark)]/60 p-4 text-[color:var(--white)]">{t("Services.design.title")}</div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow">
              <img src="/portfolio/work-2.webp" alt={t("Portfolio.frontend")} className="w-full" />
              <div className="absolute bottom-0 w-full bg-[var(--dark)]/60 p-4 text-[color:var(--white)]">{t("Portfolio.frontend")}</div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow">
              <img src="/portfolio/work-3.webp" alt={t("Portfolio.applications")} className="w-full" />
              <div className="absolute bottom-0 w-full bg-[var(--dark)]/60 p-4 text-[color:var(--white)]">{t("Portfolio.applications")}</div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow">
              <img src="/portfolio/work-4.webp" alt={t("Portfolio.responsive")} className="w-full" />
              <div className="absolute bottom-0 w-full bg-[var(--dark)]/60 p-4 text-[color:var(--white)]">{t("Portfolio.responsive")}</div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow">
              <img src="/portfolio/work-5.webp" alt={t("Services.graphics.title")} className="w-full" />
              <div className="absolute bottom-0 w-full bg-[var(--dark)]/60 p-4 text-[color:var(--white)]">{t("Services.graphics.title")}</div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow">
              <img src="/portfolio/work-6.webp" alt={t("Portfolio.workspace")} className="w-full" />
              <div className="absolute bottom-0 w-full bg-[var(--dark)]/60 p-4 text-[color:var(--white)]">{t("Portfolio.workspace")}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--alternate)] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-10 text-center text-[2rem]/[1.15] font-bold">
            {t.rich("Contact.heading", { accent })}
          </h2>

          <div className="grid items-start gap-10 md:grid-cols-2">
            <div>
              <img src="/portfolio/riead.webp" alt="RIEAD" className="h-12" />
              <p className="mt-4 text-[color:var(--muted)]">{t("Contact.description")}</p>
            </div>
            <ContactForm email="riead@diginixcreator.com" />
          </div>
        </div>
      </div>

      <div className="bg-[var(--dark)] text-[color:var(--muted)]">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p className="text-base">{t("Footer.copyright")}</p>
        </div>
      </div>
    </>
  );
}
