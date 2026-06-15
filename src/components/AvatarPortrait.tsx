import avatarSrc from "../assets/william-vector.svg";
import avatarBackSrc from "../assets/william-fond-vector.svg";

interface AvatarPortraitProps {
  className?: string;
}

const ALT_TEXT = "Portrait illustré de William JI";

export default function AvatarPortrait({ className = "" }: AvatarPortraitProps) {
  return (
    <div role="img" aria-label={ALT_TEXT} className={`relative aspect-[1161/1128] ${className}`}>
      {/* Calque arrière — même viewBox, recoloré orange, décalé via --avatar-offset */}
      <img
        src={avatarBackSrc}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain [translate:var(--avatar-offset)_var(--avatar-offset)]"
      />
      {/* Calque avant — avatar bleu d'origine, net, non décalé */}
      <img src={avatarSrc} aria-hidden="true" className="relative h-full w-full object-contain" />
    </div>
  );
}
