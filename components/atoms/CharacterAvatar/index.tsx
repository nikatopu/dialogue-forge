import cn from "classnames";
import { User } from "lucide-react";
import { initials } from "@/lib/characters/library";
import style from "./CharacterAvatar.module.scss";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_CLASS: Record<AvatarSize, string> = {
  xs: style.xs,
  sm: style.sm,
  md: style.md,
  lg: style.lg,
  xl: style.xl,
};

type CharacterAvatarProps = {
  /** Speaker name, for initials and alt text. Empty shows a generic person icon. */
  name: string;
  /** `#rrggbb` accent; absent for lines without a character. */
  color?: string;
  /** Resolved image URL. Empty shows the initials. */
  src?: string;
  size?: AvatarSize;
  className?: string;
};

/**
 * A character's portrait in a circle, ringed in the character's colour. With
 * no image, or one that fails to load, it shows the initials on that colour.
 */
export function CharacterAvatar({ name, color, src, size = "md", className }: CharacterAvatarProps) {
  const ring = color ?? "var(--accent-indigo)";
  return (
    <span
      className={cn(style.avatar, SIZE_CLASS[size], className)}
      // Runtime colour: each character picks its own accent.
      style={{ "--avatar-color": ring } as React.CSSProperties}
      aria-hidden={!src}
    >
      {name.trim() ? (
        <span className={style.initials}>{initials(name)}</span>
      ) : (
        <User className={style.icon} />
      )}
      {src && (
        // Portraits are user-supplied URLs, blob: and data: URLs, which next/image can't optimise.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          // Remount on change so a previous load error doesn't hide the new image.
          key={src}
          src={src}
          alt={name}
          className={style.img}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      )}
    </span>
  );
}
