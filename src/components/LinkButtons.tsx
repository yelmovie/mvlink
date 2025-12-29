"use client";

interface LinkButtonProps {
  href?: string;
  label: string;
  onClick?: () => void;
  colorClass: string;
  icon?: React.ReactNode;
}

function LinkButton({
  href,
  label,
  onClick,
  colorClass,
  icon,
}: LinkButtonProps) {
  const content = (
    <span className={`brush-banner ${colorClass}`}>
      {icon && <span className="sns-icon">{icon}</span>}
      {label}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="brush-link"
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="brush-link" type="button">
      {content}
    </button>
  );
}

export default function LinkButtons({
  onMailClick,
}: {
  onMailClick?: () => void;
}) {
  return (
    <section className="link-buttons-section">
      <LinkButton
        href="https://brunch.co.kr/@moviessam"
        label="Brunch"
        colorClass="brush-teal-light"
        icon={
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            <path d="M8 7h8" />
            <path d="M8 11h8" />
            <path d="M8 15h4" />
          </svg>
        }
      />
      <LinkButton
        href="https://www.youtube.com/@moviessam_ttm"
        label="YouTube"
        colorClass="brush-olive-brown"
        icon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        }
      />
      <LinkButton
        href="https://www.instagram.com/moviesamm/"
        label="Instagram"
        colorClass="brush-olive-dark"
        icon={
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        }
      />
      <LinkButton label="App" colorClass="brush-pastel-lavender" />
      <LinkButton
        label="문의하기"
        onClick={onMailClick}
        colorClass="brush-olive-brown"
        icon={
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        }
      />
    </section>
  );
}
