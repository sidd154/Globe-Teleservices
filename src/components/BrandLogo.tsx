import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "h-14" }: BrandLogoProps) {
  // Color variables depending on variant
  const globeTextColor = variant === "light" ? "#004B87" : "#FFFFFF";
  const teleservicesColor = variant === "light" ? "#F58220" : "#FE9800";
  const globeBgColor = "#004B87";
  const orbitalColor = "#F58220";

  return (
    <svg
      viewBox="0 0 240 85"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Globe Teleservices Logo"
    >
      {/* 1. Behind orbital swoosh leg (dipping behind top-left of the globe) */}
      <g transform="rotate(-20 110 35)">
        <path
          d="M 82 35 A 28 9 0 0 1 138 35"
          fill="none"
          stroke={orbitalColor}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>

      {/* 2. Globe O Body */}
      {/* Background Sphere */}
      <circle cx="110" cy="35" r="19" fill={globeBgColor} />
      
      {/* Latitude horizontal lines */}
      <line x1="91" y1="35" x2="129" y2="35" stroke="#ffffff" strokeWidth="0.8" opacity="0.85" />
      <path d="M 92.5 29 Q 110 33 127.5 29" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.75" />
      <path d="M 92.5 41 Q 110 37 127.5 41" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.75" />
      <path d="M 96.5 24 Q 110 28 123.5 24" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.65" />
      <path d="M 96.5 46 Q 110 42 123.5 46" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.65" />

      {/* Longitude vertical lines */}
      <line x1="110" y1="16" x2="110" y2="54" stroke="#ffffff" strokeWidth="0.8" opacity="0.85" />
      <path d="M 101 17 Q 107 35 101 53" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.75" />
      <path d="M 119 17 Q 113 35 119 53" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.75" />
      <path d="M 95 20 Q 104 35 95 50" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.65" />
      <path d="M 125 20 Q 116 35 125 50" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.65" />

      {/* 3. Front orbital swoosh leg (sweeping in front of the bottom-right and curving around) */}
      <g transform="rotate(-20 110 35)">
        <path
          d="M 138 35 A 28 9 0 0 1 82 35"
          fill="none"
          stroke={orbitalColor}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* 4. Text Left Segment "GL" */}
      <text
        x="18"
        y="50"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="850"
        fontSize="48"
        fill={globeTextColor}
        letterSpacing="-1"
      >
        GL
      </text>

      {/* 5. Text Right Segment "BE" */}
      <text
        x="142"
        y="50"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="850"
        fontSize="48"
        fill={globeTextColor}
        letterSpacing="-1"
      >
        BE
      </text>

      {/* 6. Registered Trademark Symbol ® */}
      <text
        x="206"
        y="18"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="12"
        fill={globeTextColor}
      >
        ®
      </text>

      {/* 7. Underneath Subtext "TELESERVICES" */}
      <text
        x="18"
        y="75"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="bold"
        fontSize="16.5"
        fill={teleservicesColor}
        letterSpacing="0.29em"
      >
        TELESERVICES
      </text>
    </svg>
  );
}
