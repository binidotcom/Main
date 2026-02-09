export type DiagnoseFormData = {
  name: string;
  phone: string;
  niche: string;
  objective: string;
};

export function whatsappMessage(data: DiagnoseFormData) {
  return `Oi Vini, sou ${data.name}. Meu nicho é ${data.niche}. Quero ${data.objective}. Meu WhatsApp é ${data.phone}. Podemos agendar um diagnóstico?`;
}
