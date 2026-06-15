import manutanLogo from "../assets/logos/manutan.svg";
import laposteLogo from "../assets/logos/laposte.svg";
import babilouLogo from "../assets/logos/babilou.svg";
import cedhysLogo from "../assets/logos/cedhys.svg";
import digilityxLogo from "../assets/logos/digilityx.svg";

const LOGOS: Record<string, string> = {
  Manutan: manutanLogo,
  "La Poste": laposteLogo,
  Babilou: babilouLogo,
  CEDHYS: cedhysLogo,
  Digilityx: digilityxLogo,
};

interface ClientLogoProps {
  client: string;
  /** "lg" (cards projets, 64px) ou "sm" (en-tête de case study, 32px). */
  size?: "lg" | "sm";
}

const SIZES = {
  lg: "h-[4rem] max-w-[11rem]",
  sm: "h-[2rem] max-w-[7rem]",
};

/** Logo client en couleur d'origine, centré dans une zone de hauteur fixe. */
export default function ClientLogo({ client, size = "lg" }: ClientLogoProps) {
  const src = LOGOS[client];
  if (!src) return null;

  const [heightClass, maxWidthClass] = SIZES[size].split(" ");

  return (
    <div className={`flex ${heightClass} items-center justify-center`}>
      <img src={src} alt={client} className={`max-h-full ${maxWidthClass} object-contain`} />
    </div>
  );
}
