"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const getWhatsappUrl = () =>
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/55SEUNUMERO";

export function WhatsAppFloating() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 transition-all duration-300",
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      <Button size="lg" asChild>
        <a href={getWhatsappUrl()} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </Button>
    </div>
  );
}
