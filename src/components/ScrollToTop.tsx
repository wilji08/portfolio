import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Remet le scroll en haut à chaque changement de route, pour ne pas
 * conserver la position de scroll de la page précédente (comportement
 * par défaut de React Router). Toujours instantané (jamais d'animation),
 * pour respecter prefers-reduced-motion même si `html` a `scroll-behavior:
 * smooth`.
 *
 * Si l'URL contient une ancre (#id), on laisse le scroll-vers-ancre interne
 * faire son travail au lieu de forcer le haut de page.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
