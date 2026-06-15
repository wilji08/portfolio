import type { AnchorHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant = "primary" | "secondary";

/** Styles partagés des boutons/CTA — taille de texte et padding cohérents
 * partout (hero, cards, contact, pages projet). */
const BASE =
  "rounded-md px-800 py-400 text-body font-medium transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)]";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-bg-accent text-text-on-accent hover:bg-bg-accent-hover",
  secondary:
    "border border-border-default bg-neutral-0 text-text-primary hover:border-border-accent hover:text-text-accent",
};

/** Combine les styles de bouton partagés avec des classes additionnelles
 * (layout, gap, justification…) propres à chaque usage. À utiliser quand le
 * composant rendu n'est pas un <Button> (ex. ObfuscatedEmail, qui rend
 * son propre <a> et reçoit une className). */
export function buttonClassName(variant: ButtonVariant = "primary", className = "") {
  return [BASE, VARIANTS[variant], className].filter(Boolean).join(" ");
}

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
}

/** Bouton de navigation interne (React Router). */
export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return <Link className={buttonClassName(variant, className)} {...props} />;
}

interface ButtonAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
}

/** Bouton lien externe (<a>). */
export function ButtonAnchor({ variant = "primary", className = "", ...props }: ButtonAnchorProps) {
  return <a className={buttonClassName(variant, className)} {...props} />;
}
