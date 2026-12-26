import { ExternalLink } from "lucide-react";
import { MVP_URL } from "../data/proposal";

export interface LiveMvpButtonProps {
  label?: string;
  compact?: boolean;
  title?: string;
  ariaLabel?: string;
}

export function LiveMvpButton({
  label = "Launch Live MVP",
  compact = false,
  title,
  ariaLabel
}: LiveMvpButtonProps) {
  return (
    <a
      href={MVP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={compact ? "mvp-primary-btn mvp-primary-btn-sm" : "mvp-primary-btn"}
      title={title}
      aria-label={ariaLabel}
    >
      <span className="live-pulse-container" aria-hidden="true">
        <span className="live-pulse-ring" />
        <span className="live-pulse-core" />
      </span>
      {label}
      <ExternalLink size={compact ? 13 : 16} aria-hidden="true" />
    </a>
  );
}

export interface SectionHeaderProps {
  num: string;
  id: string;
  title: string;
}

export function SectionHeader({ num, id, title }: SectionHeaderProps) {
  return (
    <>
      <div className="section-label" aria-hidden="true">
        <span className="section-num">{num}</span>
        <div className="section-rule" />
      </div>
      <h2 id={id}>{title}</h2>
    </>
  );
}
