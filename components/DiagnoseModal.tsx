"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { DiagnoseFormData, whatsappMessage } from "@/lib/whatsappMessage";

const defaultForm: DiagnoseFormData = {
  name: "",
  phone: "",
  niche: "",
  objective: ""
};

const objectiveOptions = [
  "Vender mais",
  "Organizar conteúdo",
  "Funil IG→WhatsApp",
  "Recuperação no WhatsApp",
  "Diagnóstico completo"
];

const STORAGE_KEY = "vini-diagnose-form";

const getWhatsappUrl = () =>
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/55SEUNUMERO";

type DiagnoseModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DiagnoseModal({ open, onOpenChange }: DiagnoseModalProps) {
  const [form, setForm] = useState<DiagnoseFormData>(defaultForm);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (stored) {
      try {
        setForm(JSON.parse(stored));
      } catch {
        setForm(defaultForm);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    }
  }, [form]);

  const isValid = useMemo(() => {
    return form.name && form.phone && form.niche && form.objective;
  }, [form]);

  useEffect(() => {
    if (isValid) {
      setError(null);
    }
  }, [isValid]);

  const handleSubmit = () => {
    if (!isValid) {
      setError("Preencha todos os campos para continuar.");
      return;
    }
    setError(null);
    const url = getWhatsappUrl();
    const message = encodeURIComponent(whatsappMessage(form));
    window.open(`${url}?text=${message}`, "_blank", "noopener,noreferrer");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Quero meu diagnóstico</DialogTitle>
          <DialogDescription>
            Responda rápido para receber um direcionamento personalizado via WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm text-base-200">
              Nome
            </label>
            <Input
              id="name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Seu nome"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="phone" className="text-sm text-base-200">
              WhatsApp
            </label>
            <Input
              id="phone"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              placeholder="(00) 00000-0000"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="niche" className="text-sm text-base-200">
              Nicho/Empresa
            </label>
            <Input
              id="niche"
              value={form.niche}
              onChange={(event) => setForm({ ...form, niche: event.target.value })}
              placeholder="Seu nicho ou empresa"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-base-200">Objetivo</label>
            <Select
              value={form.objective}
              onValueChange={(value) => setForm({ ...form, objective: value })}
              options={objectiveOptions}
              placeholder="Selecione o objetivo"
            />
          </div>
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
          <Button onClick={handleSubmit}>Enviar e abrir WhatsApp</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
