import { ChevronLeft } from 'lucide-react';

export default function TopBar({ title, subtitle, onBack, rightIcon, onRight, variant, rightLabel, onRightLabel,   rightContent,  }) {
  if (variant === 'centered') {
    return (
      <div className="topbar-centered">
        {onBack && (
          <button className="topbar-circle-back" onClick={onBack} aria-label="Go back">
            <ChevronLeft size={17} />
          </button>
        )}
        <div className="topbar-centered-title">{title}</div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center" }}>
          {rightContent ? (
            rightContent
          ) : (
            rightLabel && (
              <button className="topbar-link" onClick={onRightLabel}>
                {rightLabel}
              </button>
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="topbar">
      {onBack && (
        <button className="topbar-back" onClick={onBack} aria-label="Go back">
          <ChevronLeft size={19} />
        </button>
      )}
      <div>
        <div className="topbar-title">{title}</div>
        {subtitle && <div className="topbar-sub">{subtitle}</div>}
      </div>
      {rightIcon && (
        <button className="topbar-action" onClick={onRight} aria-label="Action" style={{ marginLeft: 'auto' }}>
          {rightIcon}
        </button>
      )}
    </div>
  );
}
