type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const WhatsIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" />
  </svg>
);
export const Insta = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>);
export const Chat = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>);
export const Search = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>);
export const List = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><path d="M4 6h16M4 12h10M4 18h6" /></svg>);
export const Heart = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" /></svg>);
export const Clip = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><path d="M8 4h8v16H8z" /><path d="M10 10h4M10 14h4" /></svg>);
export const Check = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><path d="M20 6L9 17l-5-5" /></svg>);
export const Shield = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></svg>);
export const Clock = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} className={className}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const Left = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} strokeWidth={2} className={className}><path d="M15 18l-6-6 6-6" /></svg>);
export const Right = ({ className }: P) => (<svg viewBox="0 0 24 24" {...base} strokeWidth={2} className={className}><path d="M9 18l6-6-6-6" /></svg>);
export const Pause = ({ className }: P) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>);
export const Play = ({ className }: P) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}><path d="M8 5l11 7-11 7z" /></svg>);

export const objectiveIcon: Record<string, React.ReactNode> = {
  harmonizar: <><circle cx="15" cy="15" r="11" /><path d="M15 4v22M8 11c3 2 11 2 14 0M8 19c3-2 11-2 14 0" /></>,
  prevenir: <><path d="M15 3l9 4v7c0 6-4 10.5-9 12-5-1.5-9-6-9-12V7z" /><path d="M11 15l3 3 6-6" /></>,
  rejuvenescer: <><circle cx="15" cy="15" r="5" /><path d="M15 3v4M15 23v4M3 15h4M23 15h4M6.5 6.5l3 3M20.5 20.5l3 3M6.5 23.5l3-3M20.5 9.5l3-3" /></>,
  contornar: <path d="M11 3c-3 6 4 8 1 13s-3 8 0 11M19 3c3 6-4 8-1 13s3 8 0 11" />,
  tratar: <><path d="M15 4c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" /><path d="M11 19a4 4 0 0 0 4 4" /></>,
};
