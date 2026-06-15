"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { Spotlight } from "@/components/ui/spotlight";

const SplineScene = dynamic(
  () => import("@/components/ui/splite").then((m) => ({ default: m.SplineScene })),
  { ssr: false, loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-teal-400/30 border-t-teal-400 animate-spin" />
    </div>
  )},
);

const ease = [0.22, 0.61, 0.36, 1] as const;

export default function HeroSection() {
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mockupRef.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      el.style.transform = `perspective(1600px) rotateX(${5 - dy * 4}deg) rotateY(${dx * 3}deg) scale(1)`;
    };
    const handleMouseLeave = () => {
      el.style.transform = "perspective(1600px) rotateX(5deg) rotateY(0deg) scale(1)";
    };
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      parent.removeEventListener("mousemove", handleMouseMove);
      parent.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-16 mesh-hero">

      {/* Vignette — keeps text legible against the background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 95% 85% at 28% 50%, transparent 22%, rgba(3,11,24,0.50) 80%, rgba(3,11,24,0.70) 100%)',
          zIndex: 1,
        }}
      />

      {/* ── Layer 1: Two-column hero content ─────────────────────────────────── */}
      <div
        className="relative flex-1 flex items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        style={{ zIndex: 2 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">

          {/* ── LEFT: Text content ──────────────────────────────────────────── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-8 text-xs font-semibold tracking-wide"
              style={{
                background: "rgba(15,118,110,0.10)",
                border:     "1px solid rgba(15,118,110,0.25)",
                color:      "#5eead4",
                boxShadow:  "0 0 20px rgba(15,118,110,0.10)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              For construction, manufacturing &amp; engineering teams
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6"
              style={{ letterSpacing: "-0.04em" }}
            >
              A workspace for{" "}
              <span className="gradient-text-blue">technical drawings</span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.2 }}
              className="text-lg lg:text-xl leading-relaxed mb-3 max-w-xl"
              style={{ color: "rgba(255,255,255,0.60)" }}
            >
              VizeDraw helps construction, manufacturing, and engineering teams organize drawing sets, run review markups, compare revisions, and export quantities in one place.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm mb-10"
              style={{ color: "rgba(255,255,255,0.32)" }}
            >
              For teams that work from drawings every day, not occasional PDF uploads.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center lg:items-start gap-3"
            >
              <Link href="/company" className="btn-primary px-7 py-3 text-base">
                Request demo
              </Link>
              <Link href="/pricing" className="btn-ghost px-7 py-3 text-base">
                View pricing
              </Link>
            </motion.div>

            {/* Trust stat row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex items-center gap-6 mt-10"
            >
              {[
                { value: "500+", label: "Engineering teams" },
                { value: "2M+",  label: "Drawings managed" },
                { value: "99.9%", label: "Uptime SLA" },
              ].map((stat) => (
                <div key={stat.value} className="text-center lg:text-left">
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: Interactive Spline 3D Robot ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1,  scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative hidden lg:block"
            style={{ height: "680px" }}
          >
            {/* Dark card container with overflow clip for the scene */}
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden"
              style={{
                background: "rgba(3,11,24,0.60)",
                border:     "1px solid rgba(255,255,255,0.06)",
                boxShadow:  "0 0 80px rgba(15,118,110,0.08), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {/* Aceternity spotlight sweep */}
              <Spotlight
                className="-top-40 left-0 md:left-40 md:-top-10"
                fill="rgba(45,212,191,0.6)"
              />

              {/* Spline 3D interactive robot */}
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />

              {/* Edge vignette — blends scene into card edges */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 55%, rgba(3,11,24,0.55) 100%)",
                }}
              />
            </div>

            {/* Floating badge — top left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1,  x:   0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="absolute -left-4 top-16 flex items-center gap-2.5 px-4 py-3 rounded-xl animate-float pointer-events-none"
              style={{
                background:     "rgba(3,11,24,0.90)",
                backdropFilter: "blur(20px)",
                border:         "1px solid rgba(255,255,255,0.10)",
                boxShadow:      "0 4px 0 rgba(0,0,0,0.3), 0 12px 32px rgba(0,0,0,0.5)",
              }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.25)" }}>
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">AI Review complete</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.40)" }}>Sheet A-201 · 0.3 s</p>
              </div>
            </motion.div>

            {/* Floating badge — bottom right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1,  x:  0 }}
              transition={{ duration: 0.7, delay: 1.5 }}
              className="absolute -right-4 bottom-24 flex items-center gap-2.5 px-4 py-3 rounded-xl animate-float-delayed pointer-events-none"
              style={{
                background:     "rgba(3,11,24,0.90)",
                backdropFilter: "blur(20px)",
                border:         "1px solid rgba(255,255,255,0.10)",
                boxShadow:      "0 4px 0 rgba(0,0,0,0.3), 0 12px 32px rgba(0,0,0,0.5)",
              }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(15,118,110,0.15)", border: "1px solid rgba(15,118,110,0.25)" }}>
                <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Intelligent analysis</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.40)" }}>Powered by VizeDraw AI</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Bottom separator */}
      <div className="separator" style={{ position: "relative", zIndex: 2 }} />
    </section>
  );
}
