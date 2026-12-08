import React from "react";
import { ProductSilhouette } from "@/types/ecommerce";

interface ProductArtworkProps {
  silhouette: ProductSilhouette;
  bgFrom?: string;
  bgTo?: string;
  accent?: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function ProductArtwork({
  silhouette,
  bgFrom = "#F6F3EE",
  bgTo = "#E8E1D7",
  accent = "#1E3A34",
  label,
  compact = false,
  className = "",
}: ProductArtworkProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 38%, ${bgFrom} 0%, ${bgTo} 100%)`,
      }}
    >
      <svg
        viewBox="0 0 220 220"
        className={compact ? "h-full w-full p-1.5" : "h-4/5 w-4/5 drop-shadow-[0_14px_18px_rgba(24,35,32,0.12)]"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Soft studio floor shadow */}
        <ellipse cx="110" cy="186" rx="56" ry="9" fill="#182320" fillOpacity="0.09" />

        {silhouette === "pillow" && (
          <g>
            <path
              d="M64 166C48 166 40 150 40 120V82C40 48 68 28 110 28C152 28 180 48 180 82V120C180 150 172 166 156 166C140 166 134 150 134 124V92C134 74 124 64 110 64C96 64 86 74 86 92V124C86 150 80 166 64 166Z"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="4"
            />
            <path
              d="M58 84C58 58 80 44 110 44C140 44 162 58 162 84"
              stroke={accent}
              strokeOpacity="0.25"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="96" y="144" width="28" height="10" rx="5" fill={accent} fillOpacity="0.18" />
          </g>
        )}

        {silhouette === "apparel" && (
          <g>
            <path
              d="M72 48L110 58L148 48L178 78L158 104L144 92V168H76V92L62 104L42 78L72 48Z"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M88 53C94 67 126 67 132 53"
              stroke={accent}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line x1="76" y1="138" x2="144" y2="138" stroke={accent} strokeOpacity="0.25" strokeWidth="3" />
          </g>
        )}

        {silhouette === "onesie" && (
          <g>
            <path
              d="M74 44C84 58 136 58 146 44L174 68L158 92L142 82V132C142 152 128 172 110 172C92 172 78 152 78 132V82L62 92L46 68L74 44Z"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M110 58V166" stroke={accent} strokeOpacity="0.3" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="101" cy="158" r="3.5" fill={accent} />
            <circle cx="110" cy="161" r="3.5" fill={accent} />
            <circle cx="119" cy="158" r="3.5" fill={accent} />
          </g>
        )}

        {silhouette === "blanket" && (
          <g>
            <rect x="48" y="54" width="124" height="114" rx="16" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <rect x="60" y="68" width="100" height="86" rx="10" fill={accent} fillOpacity="0.08" />
            <path d="M48 92H172M48 128H172" stroke={accent} strokeOpacity="0.28" strokeWidth="3" />
            <circle cx="110" cy="110" r="14" stroke={accent} strokeWidth="3" />
          </g>
        )}

        {silhouette === "balm" && (
          <g>
            <rect x="64" y="66" width="92" height="22" rx="8" fill={accent} />
            <rect x="56" y="86" width="108" height="84" rx="18" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <rect x="74" y="108" width="72" height="40" rx="8" fill={accent} fillOpacity="0.12" />
            <line x1="88" y1="124" x2="132" y2="124" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="96" y1="136" x2="124" y2="136" stroke={accent} strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {silhouette === "kit" && (
          <g>
            <rect x="44" y="64" width="132" height="106" rx="16" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <path d="M84 64V50C84 42 90 36 98 36H122C130 36 136 42 136 50V64" stroke={accent} strokeWidth="4" />
            <rect x="44" y="96" width="132" height="14" fill={accent} fillOpacity="0.14" />
            <path d="M110 118V148M95 133H125" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {silhouette === "pump" && (
          <g>
            <rect x="72" y="42" width="76" height="44" rx="16" fill={accent} />
            <circle cx="110" cy="64" r="10" fill="#FFFFFF" fillOpacity="0.85" />
            <path
              d="M66 94C66 86 72 80 80 80H140C148 80 154 86 154 94V132C154 156 134 174 110 174C86 174 66 156 66 132V94Z"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="4"
            />
            <line x1="92" y1="114" x2="110" y2="114" stroke={accent} strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
            <line x1="92" y1="130" x2="120" y2="130" stroke={accent} strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
            <line x1="92" y1="146" x2="114" y2="146" stroke={accent} strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {silhouette === "bottle" && (
          <g>
            <path d="M98 36C98 28 122 28 122 36L126 56H94L98 36Z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="3.5" />
            <rect x="82" y="56" width="56" height="16" rx="6" fill={accent} />
            <rect x="74" y="72" width="72" height="100" rx="20" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <path d="M94 98H116M94 116H122M94 134H116M94 152H112" stroke={accent} strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {silhouette === "formula" && (
          <g>
            <rect x="64" y="48" width="92" height="16" rx="6" fill={accent} />
            <rect x="68" y="64" width="84" height="108" rx="12" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <rect x="78" y="88" width="64" height="54" rx="8" fill={accent} fillOpacity="0.12" />
            <circle cx="110" cy="115" r="14" fill={accent} fillOpacity="0.22" />
            <circle cx="110" cy="115" r="6" fill={accent} />
          </g>
        )}

        {silhouette === "utensils" && (
          <g>
            <rect x="46" y="78" width="128" height="84" rx="22" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <line x1="110" y1="78" x2="110" y2="122" stroke={accent} strokeWidth="3.5" />
            <line x1="46" y1="122" x2="174" y2="122" stroke={accent} strokeWidth="3.5" />
            <path d="M68 54H152" stroke={accent} strokeWidth="5" strokeLinecap="round" />
            <circle cx="68" cy="54" r="7" fill={accent} />
          </g>
        )}

        {silhouette === "thermometer" && (
          <g>
            <path
              d="M84 48C84 38 92 32 104 32H134C144 32 150 38 150 48V68C150 82 140 92 128 96L122 162C121 170 115 174 107 174H97C89 174 84 168 85 160L90 98C86 92 84 84 84 74V48Z"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="4"
            />
            <rect x="98" y="48" width="38" height="24" rx="6" fill={accent} fillOpacity="0.16" />
            <circle cx="117" cy="60" r="5" fill="#15803D" />
            <circle cx="106" cy="122" r="7" fill={accent} />
          </g>
        )}

        {silhouette === "remedy" && (
          <g>
            <rect x="94" y="34" width="32" height="20" rx="5" fill={accent} />
            <rect x="86" y="54" width="48" height="14" rx="4" fill={accent} fillOpacity="0.25" />
            <rect x="72" y="68" width="76" height="104" rx="16" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <rect x="84" y="92" width="52" height="54" rx="8" fill={accent} fillOpacity="0.1" />
            <path d="M110 105V133M96 119H124" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {silhouette === "hygiene" && (
          <g>
            <path d="M74 48H146L138 152H82L74 48Z" fill="#FFFFFF" stroke={accent} strokeWidth="4" strokeLinejoin="round" />
            <rect x="90" y="152" width="40" height="18" rx="5" fill={accent} />
            <rect x="88" y="76" width="44" height="44" rx="8" fill={accent} fillOpacity="0.14" />
            <line x1="98" y1="98" x2="122" y2="98" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {silhouette === "book" && (
          <g>
            <rect x="54" y="46" width="112" height="126" rx="12" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
            <rect x="54" y="46" width="22" height="126" rx="6" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="3.5" />
            <circle cx="122" cy="96" r="22" fill={accent} fillOpacity="0.16" />
            <path d="M98 138H146" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <path d="M106 150H138" stroke={accent} strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {silhouette === "toy" && (
          <g>
            <rect x="60" y="142" width="100" height="22" rx="11" fill={accent} />
            <rect x="70" y="114" width="80" height="22" rx="11" fill={accent} fillOpacity="0.72" />
            <rect x="80" y="86" width="60" height="22" rx="11" fill={accent} fillOpacity="0.46" />
            <rect x="90" y="58" width="40" height="22" rx="11" fill="#FFFFFF" stroke={accent} strokeWidth="3.5" />
            <circle cx="110" cy="42" r="10" fill={accent} />
          </g>
        )}
      </svg>

      {!compact && label && (
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#3D4A46] shadow-xs backdrop-blur-xs">
          {label}
        </span>
      )}
    </div>
  );
}

