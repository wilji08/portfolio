/**
 * Marqueur explicite de contenu manquant — jamais de chiffre ou de fait
 * inventé. `block` pour un paragraphe entier, sinon affichage en ligne.
 */
export default function Placeholder({
  children,
  block = false,
}: {
  children: React.ReactNode;
  block?: boolean;
}) {
  const className =
    "rounded-sm border border-dashed border-border-strong bg-bg-subtle px-300 py-100 text-text-secondary";

  if (block) {
    return <p className={`${className} text-body`}>{children}</p>;
  }

  return <span className={`${className} text-body-sm`}>{children}</span>;
}
