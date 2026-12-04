
import React from "react";

function Button({
  text,
  className,
  id,
  href,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
}) {
  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        className={className}
        id={id}
        target={target}
        rel={rel}
        onClick={disabled ? undefined : onClick}
        aria-disabled={disabled}
        style={{
          display: "inline-block",
          textDecoration: "none",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.4 : 1,
          pointerEvents: disabled ? "none" : "auto",
        }}
      >
        {text}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={`${className || ""} ${disabled ? "btn-disabled" : ""}`}
      id={id}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      aria-disabled={disabled}
    >
      {text}
    </button>
  );
}

export default Button;
