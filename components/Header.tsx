"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/data/content";
import { cn, prefersReducedMotion } from "@/lib/utils";

const getWhatsappUrl = () =>
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/55SEUNUMERO";

export function Header() {
  const [activeSection, setActiveSection] = useState("services");

  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.2
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-base-900/80 backdrop-blur-lg">
      <div className="container-default flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full border border-white/20 bg-white/10" />
          <div>
            <p className="text-sm font-semibold">Vini Alves</p>
            <p className="text-xs text-base-200">Consultoria Estratégica</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={cn(
                "text-xs uppercase tracking-[0.25em] text-base-200 transition hover:text-white",
                activeSection === item.id && "text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="hidden md:inline-flex"
            onClick={() => handleScroll("cta")}
          >
            Quero meu diagnóstico
          </Button>
          <Button asChild>
            <a href={getWhatsappUrl()} target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
