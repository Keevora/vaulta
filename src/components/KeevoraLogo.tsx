interface KeevoraLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "full" | "icon";
}

export function KeevoraLogo({ size = "md", variant = "full" }: KeevoraLogoProps) {
  const iconSizes = { sm: 28, md: 36, lg: 48 };
  const s = iconSizes[size];

  return (
    <div className="flex items-center gap-2.5">
      {/* Keevora Shield Icon with Keyhole and Circuit Lines */}
      <svg
        width={s}
        height={s}
        viewBox="0 0 40 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main Shield */}
        <path
          d="M20 2L4 8V20C4 30.5 11 40.1 20 42C29 40.1 36 30.5 36 20V8L20 2Z"
          fill="url(#keevoraGrad)"
        />
        <path
          d="M20 2L4 8V20C4 30.5 11 40.1 20 42C29 40.1 36 30.5 36 20V8L20 2Z"
          stroke="url(#keevoraGrad2)"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Keyhole circle */}
        <circle cx="20" cy="22" r="4" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="0.5" />
        <circle cx="20" cy="22" r="2.2" fill="white" />
        {/* Keyhole stem */}
        <rect x="19.2" y="23.5" width="1.6" height="4.5" rx="0.8" fill="white" />
        {/* Circuit lines - left */}
        <line x1="8" y1="14" x2="13" y2="14" stroke="url(#keevoraGrad2)" strokeWidth="1" opacity="0.6" />
        <circle cx="13" cy="14" r="0.8" fill="white" opacity="0.8" />
        {/* Circuit lines - right */}
        <line x1="27" y1="14" x2="32" y2="14" stroke="url(#keevoraGrad2)" strokeWidth="1" opacity="0.6" />
        <circle cx="27" cy="14" r="0.8" fill="white" opacity="0.8" />
        <defs>
          <linearGradient id="keevoraGrad" x1="4" y1="2" x2="36" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0A1F44" />
            <stop offset="1" stopColor="#3AB0A2" />
          </linearGradient>
          <linearGradient id="keevoraGrad2" x1="4" y1="2" x2="36" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3AB0A2" />
            <stop offset="1" stopColor="#0A1F44" />
          </linearGradient>
        </defs>
      </svg>
      {variant === "full" && (
        <span
          className="text-white"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: size === "sm" ? "18px" : size === "md" ? "22px" : "28px",
            letterSpacing: "0.02em",
          }}
        >
          Keevora
        </span>
      )}
    </div>
  );
}
