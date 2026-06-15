// Adresse stockée en morceaux pour ne pas apparaître en clair dans le
// HTML/JSX — reconstituée au runtime côté client.
const EMAIL_USER = "william.ji";
const EMAIL_DOMAIN = "outlook";
const EMAIL_TLD = "fr";

interface ObfuscatedEmailProps {
  className?: string;
  /** Libellé affiché à la place de l'adresse (ex. "Me contacter"). Par défaut, affiche l'adresse elle-même. */
  label?: string;
}

/** Lien mailto dont l'adresse est assemblée en JS au runtime, pour limiter le scraping par les robots qui lisent le code source statique. */
export default function ObfuscatedEmail({ className, label }: ObfuscatedEmailProps) {
  const email = [EMAIL_USER, "@", EMAIL_DOMAIN, ".", EMAIL_TLD].join("");
  const href = ["mailto", email].join(":");

  return (
    <a href={href} className={className} aria-label={`Envoyer un email à ${email}`}>
      {label ?? email}
    </a>
  );
}
