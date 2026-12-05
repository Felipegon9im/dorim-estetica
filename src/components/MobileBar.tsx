import { defaultMsg } from "@/content/site";
import { waLink } from "@/lib/wa";
import { WhatsIcon } from "./Icons";

/** Botão flutuante do WhatsApp: único atalho fixo para agendar, sempre visível. */
export default function MobileBar() {
  return (
    <a className="wa-float" href={waLink(defaultMsg)} target="_blank" rel="noopener" aria-label="Agendar pelo WhatsApp">
      <WhatsIcon />
    </a>
  );
}
