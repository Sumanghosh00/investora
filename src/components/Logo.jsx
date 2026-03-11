import React from "react";

export default function Logo({ size = "medium", showText = true, textColor, useImage = true }) {
  const sizeMap = {
    small: { container: 32, text: 14 },
    medium: { container: 48, text: 18 },
    large: { container: 64, text: 24 },
    xlarge: { container: 96, text: 32 },
  };

  const dimensions = sizeMap[size] || sizeMap.medium;

  const iconSvg = (
    <svg
      width={dimensions.container}
      height={dimensions.container}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle background */}
      <circle cx="48" cy="48" r="46" fill="url(#gradientBg)" stroke="#0F3460" strokeWidth="2" />

      {/* Inner design - stylized chart/growth symbol */}
      <g transform="translate(48, 48)">
        {/* Upward trending arrow */}
        <path
          d="M -12 8 L 0 -8 L 12 8"
          stroke="white"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Dollar sign */}
        <text
          x="0"
          y="5"
          textAnchor="middle"
          fontSize="24"
          fontWeight="bold"
          fill="white"
          dominantBaseline="middle"
        >
          $
        </text>
      </g>

      {/* Gradient definitions */}
      <defs>
        <linearGradient
          id="gradientBg"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#0F3460" />
          <stop offset="50%" stopColor="#667eea" />
          <stop offset="100%" stopColor="#00A8E8" />
        </linearGradient>
      </defs>
    </svg>
  );

  const icon = useImage ? (
    <img
      src="/logo.svg"
      alt="Investora logo"
      width={dimensions.container}
      height={dimensions.container}
      style={{ display: "block" }}
    />
  ) : (
    iconSvg
  );

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {icon}

      {showText && (
        <span
          style={{
            fontSize: `${dimensions.text}px`,
            fontWeight: "700",
            fontFamily: "'Arial', sans-serif",
            letterSpacing: "-0.5px",
            ...(textColor
              ? { color: textColor }
              : {
                  background: "linear-gradient(135deg, #0F3460 0%, #667eea 50%, #00A8E8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }),
          }}
        >
          Investora
        </span>
      )}
    </div>
  );
}
