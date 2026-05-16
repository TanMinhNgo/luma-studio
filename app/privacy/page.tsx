import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy | Luma Studio",
  description:
    "Learn how Luma Studio handles data, images, and account information with a private-by-default workflow.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background p-3 sm:p-4 lg:p-5">
      <section className="hero-surface rounded-[2.5rem] border border-border/60 px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-border/60 bg-card">
                  <Image src="/logo.png" alt="Luma Studio" width={44} height={44} priority />
                </span>
                <span className="caps-2xs text-xs font-semibold uppercase text-muted-foreground">
                  Luma Studio
                </span>
              </Link>
              <span className="rounded-full border border-border/60 bg-card/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                Privacy
              </span>
            </div>
            <h1 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Private by default. Built for focused creative work.
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              We collect only what we need to run the studio, keep your uploads secure, and let
              you stay in control. This page explains what we store, how we use it, and the
              choices you have.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-border/60 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
                Last updated: May 16, 2026
              </span>
              <Button asChild className="rounded-full px-4 py-2">
                <Link href="/studio" prefetch={false}>
                  Open Studio
                </Link>
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-sm backdrop-blur">
            <h2 className="text-lg font-semibold text-foreground">Quick summary</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>We do not sell your personal data.</li>
              <li>Your images stay private and are not shared publicly by default.</li>
              <li>Only essential account and usage data is collected.</li>
              <li>You can request export or deletion at any time.</li>
            </ul>
            <div className="mt-6 rounded-2xl bg-secondary/60 p-4 text-xs text-secondary-foreground">
              Questions? Email us at privacy@lumastudio.ai
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-6xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid auto-rows-fr gap-6">
          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Information we collect</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              We collect basic account details (name, email), payment information when you
              subscribe, and usage data needed to operate the product. Uploads and generated
              images are stored to deliver your results and maintain your workspace history.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">How we use data</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              We use your data to authenticate access, render your studio history, and improve
              reliability. We do not use your content to advertise or sell it to third parties.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Image privacy</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Images are only visible to your account unless you explicitly share them. We
              restrict internal access and log activity for accountability.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Retention and deletion</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              You can delete individual images or request a full account deletion. Backup
              retention follows standard safety windows and is removed on schedule.
            </p>
          </div>
        </div>

        <div className="grid auto-rows-fr gap-6">
          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              We use session cookies to keep you signed in and remember settings. Marketing or
              tracking cookies are not required for core studio workflows.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Security</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              We apply encryption in transit, role-based access, and monitoring to protect your
              data. We also regularly review access to sensitive systems.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Your choices</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              You can export your data, update your profile details, or delete your account
              whenever you want. Reach out and we will help within a reasonable timeframe.
            </p>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Contact</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Email privacy@lumastudio.ai for questions or requests related to your data.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
