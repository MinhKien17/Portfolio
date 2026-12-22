import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type InkButtonProps = {
  label: string;
  icon?: "right" | "up-right";
  /** Internal route rendered with the router. */
  to?: string;
  /** External, mail or download target. */
  href?: string;
  download?: boolean;
  /** Open an external link in a new tab. */
  external?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  compact?: boolean;
  className?: string;
};

export default function InkButton({
  label,
  icon = "right",
  to,
  href,
  download = false,
  external = false,
  onClick,
  disabled = false,
  compact = false,
  className,
}: InkButtonProps) {
  const Arrow = icon === "up-right" ? ArrowUpRight : ArrowRight;
  const classes = [
    "ink-button",
    icon === "up-right" ? "ink-button--diagonal" : "",
    compact ? "ink-button--compact" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{label}</span>
      <span aria-hidden className="ink-button__mark">
        <Arrow className="ink-button__arrow ink-button__arrow--out" strokeWidth={2} />
        <Arrow className="ink-button__arrow ink-button__arrow--in" strokeWidth={2} />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  );
}
