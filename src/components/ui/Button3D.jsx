import React from "react";

/**
 * Tactile 3D beveled button with press-down and lift-up states.
 * Supports rendering as a <button> or <a> link.
 */
export default function Button3D({
  children,
  variant = "primary",
  size = "md",
  href,
  external = false,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
  ...rest
}) {
  const classes = [
    "btn-3d",
    `btn-3d--${variant}`,
    size === "sm" ? "btn-3d--sm" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
