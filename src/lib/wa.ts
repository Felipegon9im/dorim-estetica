import { site } from "@/content/site";

/**
 * Link do WhatsApp com mensagem pronta. Usa o número central de site.whatsapp;
 * se ainda estiver vazio, abre o WhatsApp para a pessoa escolher o contato.
 */
export const waLink = (msg: string) => {
  const text = encodeURIComponent(msg);
  const num = site.whatsapp.replace(/\D/g, "");
  return num ? `https://wa.me/${num}?text=${text}` : `https://wa.me/?text=${text}`;
};

export const instaLink = `https://www.instagram.com/${site.instagram}/`;
