import { siGooglemaps, siWaze, siUber, type SimpleIcon } from "simple-icons";
import { routes } from "@/content/site";

/**
 * Logos oficiais de Google Maps, Waze e Uber — Simple Icons (simpleicons.org, CC0).
 * Componente de servidor: só o desenho (path) dos 3 ícones vai para o HTML.
 */
const icons: Record<(typeof routes)[number]["id"], SimpleIcon> = {
  googlemaps: siGooglemaps,
  waze: siWaze,
  uber: siUber,
};

export default function RouteLinks() {
  return (
    <ul className="routes" aria-label="Como chegar">
      {routes.map((r) => {
        const icon = icons[r.id];
        return (
          <li key={r.id}>
            <a
              className="route"
              href={r.href}
              target="_blank"
              rel="noopener"
              aria-label={`Abrir rota no ${r.label}`}
              style={{ "--brand": `#${icon.hex}` } as React.CSSProperties}
            >
              <span className="route-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
              </span>
              <span className="route-label">{r.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
