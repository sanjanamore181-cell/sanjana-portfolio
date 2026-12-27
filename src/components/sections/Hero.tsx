"use client";

import dynamic from "next/dynamic";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { SceneLoader } from "@/components/three/SceneLoader";
import { personal } from "@/data/personal";

// Lazy-load the 3D canvas: it never blocks first paint and skips SSR.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <SceneLoader />,
});

export function Hero() {
  const reduce = useReducedMotion();

  const name = personal.name.split(" ");
  const firstName = name[0] ?? "";
  const lastName = name.slice(1).join(" ");

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -right-40 bottom-1/4 h-[32rem] w-[32rem] rounded-full bg-secondary/20 blur-[120px]" />
      </div>

      {/* 3D canvas on the right */}
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <HeroScene />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24">
        <div className="max-w-2xl">
          <Reveal>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">
              {personal.role}
            </p>
          </Reveal>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {reduce ? (
              <>
                {firstName} <span className="text-primary">{lastName}</span>
              </>
            ) : (
              <>
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {firstName}
                </motion.span>{" "}
                <motion.span
                  className="inline-block text-primary"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {lastName}
                </motion.span>
              </>
            )}
          </h1>

          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-muted sm:text-xl">
              {personal.headline}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              {personal.intro}
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects">
                <Button size="lg">
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href={personal.resumeUrl} download>
                <Button size="lg" variant="outline">
                  <ArrowDownToLine className="h-4 w-4" />
                  Download Resume
                </Button>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-8 flex items-center gap-4">
              {personal.socials.map((social) => {
                const Icon = social.label === "GitHub" ? GithubIcon : LinkedinIcon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}