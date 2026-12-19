"use client";

import { LayoutDashboard, Server, Sparkles } from "lucide-react";
import { FadeInSection } from "@/components/shared/FadeInSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Stagger, StaggerItem } from "@/components/shared/motion";

const services = [
  {
    title: "Mobile App Development",
    benefit: "Native-quality experiences on iOS and Android.",
    icon: LayoutDashboard,
  },
  {
    title: "Custom CRM Systems",
    benefit: "Operational clarity with workflows tailored to your team.",
    icon: Server,
  },
  {
    title: "SaaS Product Development",
    benefit: "Billing, auth, analytics, and multi-tenant patterns done right.",
    icon: Sparkles,
  },
];

export function ServicesSection() {
  return (
    <FadeInSection className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="What we do"
          title="Services We Offer"
          subtitle="Three disciplines. One product mindset: ship value early, iterate with data, and harden for scale."
        />
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((s) => (
            <StaggerItem
              key={s.title}
              as="div"
              className="group relative overflow-hidden rounded-2xl border border-brand-border bg-brand-card p-6 md:p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#0EA5E9]/50 hover:shadow-soft-md"
            >
              {/* Gradient wash that fades in on hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-50/0 via-sky-50/0 to-cyan-50/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:from-sky-50/60 group-hover:to-cyan-50/40" />
              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#06B6D4] text-white shadow-soft-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-brand-navy">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-brand-body leading-relaxed">
                  {s.benefit}
                </p>
              </div>
              {/* Bottom accent line that grows on hover */}
              <span className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] transition-all duration-500 ease-out group-hover:w-full" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </FadeInSection>
  );
}
