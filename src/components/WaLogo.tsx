/** Ícone oficial do WhatsApp (assets/whatsapp-icon.png, reduzido para 192px). */
export default function WaLogo({ size = 24, className }: { size?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/img/whatsapp.png" alt="" width={size} height={size} className={className} decoding="async" />;
}
