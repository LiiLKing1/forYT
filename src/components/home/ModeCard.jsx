import { ArrowRight, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function ModeCard({ title, description, status, to, disabled = false }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className={`mode-card ${disabled ? "mode-card-disabled" : ""}`}
      onClick={() => {
        if (!disabled && to) navigate(to);
      }}
      disabled={disabled}
    >
      <span className="mode-status">{status}</span>
      <span className="mode-title">{title}</span>
      <span className="mode-description">{description}</span>
      <span className="mode-action">
        {disabled ? (
          <>
            <Lock size={17} /> Coming Soon
          </>
        ) : (
          <>
            Open Generator <ArrowRight size={17} />
          </>
        )}
      </span>
    </button>
  );
}

