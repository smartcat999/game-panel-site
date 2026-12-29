"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { DEFAULT_LOCALE, localizePath, type SiteLocale } from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

const SAMPLE_ADDRESS = "10.144.0.3:10999";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)]";

export default function QuickStartClosing({ locale = DEFAULT_LOCALE }: { locale?: SiteLocale }) {
  const t = getMessages(locale);
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SAMPLE_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-24 pt-2 sm:px-6">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="border-t border-[var(--site-border-subtle)] pt-14"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--site-ink)] sm:text-3xl">
            {t.quickStart.heading}
          </h2>
          <Link
            href={localizePath("/docs/networking/overview", locale)}
            className={`inline-flex items-center gap-1 text-sm font-semibold text-[var(--site-accent)] hover:underline ${focusRing}`}
          >
            <span>{t.quickStart.fullGuide}</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {/* Step 01 */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.36, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[15px] font-bold tracking-tight text-[var(--site-accent)]">
                01
              </span>
              <span
                aria-hidden
                className="hidden h-px flex-1 md:block"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--site-accent) 42%, transparent 0%)",
                  backgroundSize: "8px 1px",
                  backgroundRepeat: "repeat-x",
                  opacity: 0.32,
                }}
              />
            </div>

            <h3 className="mt-3.5 text-[17px] font-bold tracking-[-0.015em] text-[var(--site-ink)]">
              {t.quickStart.step1Title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.68] text-[var(--site-ink-muted)]">
              {t.quickStart.step1Desc}
            </p>

            <div className="mt-auto pt-4">
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--site-ink-body)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/65" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{t.quickStart.runningBadge}</span>
              </span>
            </div>
          </motion.div>

          {/* Step 02 */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.36, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[15px] font-bold tracking-tight text-[var(--site-accent)]">
                02
              </span>
              <span
                aria-hidden
                className="hidden h-px flex-1 md:block"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--site-accent) 42%, transparent 0%)",
                  backgroundSize: "8px 1px",
                  backgroundRepeat: "repeat-x",
                  opacity: 0.32,
                }}
              />
            </div>

            <h3 className="mt-3.5 text-[17px] font-bold tracking-[-0.015em] text-[var(--site-ink)]">
              {t.quickStart.step2Title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.68] text-[var(--site-ink-muted)]">
              {t.quickStart.step2Desc}
            </p>

            <div className="mt-auto pt-4">
              <button
                type="button"
                onClick={handleCopy}
                aria-label={t.quickStart.copyAria}
                className={`inline-flex items-center gap-2.5 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-3 py-1.5 font-mono text-[12.5px] text-[var(--site-ink-body)] transition-colors hover:border-[var(--site-border-strong)] hover:text-[var(--site-ink)] active:scale-[0.98] ${focusRing}`}
              >
                <span>{SAMPLE_ADDRESS}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 font-sans text-[11.5px] font-medium text-emerald-500">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                    {t.quickStart.copied}
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[var(--site-ink-subtle)]" aria-hidden />
                )}
              </button>
            </div>
          </motion.div>

          {/* Step 03 */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.36, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[15px] font-bold tracking-tight text-[var(--site-accent)]">
                03
              </span>
            </div>

            <h3 className="mt-3.5 text-[17px] font-bold tracking-[-0.015em] text-[var(--site-ink)]">
              {t.quickStart.step3Title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.68] text-[var(--site-ink-muted)]">
              {t.quickStart.step3Desc}
            </p>

            <div className="mt-auto pt-4">
              <Link
                href={localizePath("/docs/games/dst", locale)}
                className={`inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--site-accent)] transition-colors hover:underline ${focusRing}`}
              >
                <span>{t.quickStart.dstExample}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
