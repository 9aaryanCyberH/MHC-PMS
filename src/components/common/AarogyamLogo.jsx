import React from 'react';

/**
 * Aarogyam Brand Logo
 * Official Aarogyam Mental Health Care ("Talk • Heal • Thrive") lockup
 */
export const AarogyamLogo = ({ 
  size = "md", 
  showText = true, 
  variant = "light", // 'light' (on white/light bg) or 'dark' (on dark bg)
  subtitle = "Hospitals"
}) => {
  const heightMap = {
    xs: "h-9",
    sm: "h-12",
    md: "h-14",
    lg: "h-16",
    xl: "h-20"
  };

  const imgHeight = heightMap[size] || heightMap.md;
  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2 select-none">
      <div className={isDark ? "bg-white/95 px-2.5 py-1 rounded-xl shadow-xs inline-flex items-center" : "inline-flex items-center"}>
        <img
          src="/aarogyam-logo.png"
          alt="Aarogyam Mental Health Care — Talk • Heal • Thrive"
          className={`${imgHeight} w-auto object-contain ${isDark ? '' : 'mix-blend-multiply'}`}
        />
      </div>
      {showText && subtitle && (
        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 shrink-0">
          {subtitle}
        </span>
      )}
    </div>
  );
};

