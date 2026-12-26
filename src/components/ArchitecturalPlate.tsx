import { useState } from 'react';
import { PlateType } from '../data/studioData';

interface ArchitecturalPlateProps {
  type: PlateType;
  className?: string;
}

/**
 * Editorial monochrome orthographic drawing plates for archive works,
 * drafted on warm stone paper (#EDE8DE) in ink (#1C1A17) and terracotta (#9E5A3C).
 */
export function ArchitecturalPlate({ type, className = '' }: ArchitecturalPlateProps) {
  return (
    <div
      className={`relative w-full h-full bg-[#EDE8DE] overflow-hidden select-none flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {type === 'plan-apothecary' && (
        <svg viewBox="0 0 600 450" className="w-full h-full" fill="none">
          {/* Fine datum grid */}
          <path
            d="M60 0V450M180 0V450M300 0V450M420 0V450M540 0V450M0 90H600M0 225H600M0 360H600"
            stroke="#DCD6CA"
            strokeWidth="0.75"
          />
          {/* Outer masonry vault walls */}
          <rect x="96" y="72" width="408" height="306" stroke="#1C1A17" strokeWidth="2.5" />
          <rect x="114" y="90" width="372" height="270" stroke="#1C1A17" strokeWidth="1" />
          {/* Groin vault diagonal ribs */}
          <path
            d="M114 90L246 225M246 90L114 225M246 90L486 225M486 90L246 225M114 225L246 360M246 225L114 360M246 225L486 360M486 225L246 360"
            stroke="#B8B0A2"
            strokeWidth="0.85"
            strokeDasharray="4 4"
          />
          {/* Central monolithic stone basin */}
          <rect x="258" y="176" width="144" height="98" fill="#E3DDD1" stroke="#1C1A17" strokeWidth="1.5" />
          <ellipse cx="330" cy="225" rx="34" ry="20" stroke="#9E5A3C" strokeWidth="1.2" />
          <circle cx="330" cy="225" r="2.5" fill="#9E5A3C" />
          {/* Entry door swing */}
          <path d="M114 360V308" stroke="#1C1A17" strokeWidth="1.2" />
          <path d="M114 308C143 308 166 331 166 360" stroke="#9E5A3C" strokeWidth="1" strokeDasharray="3 3" />
          {/* Perimeter apothecary shelving */}
          <rect x="114" y="90" width="372" height="20" fill="#E3DDD1" stroke="#1C1A17" strokeWidth="0.9" />
          <rect x="466" y="110" width="20" height="250" fill="#E3DDD1" stroke="#1C1A17" strokeWidth="0.9" />
          {/* Dimension datum line */}
          <path d="M96 408H504M96 401V415M504 401V415" stroke="#5C564D" strokeWidth="0.8" />
          <text x="300" y="425" textAnchor="middle" fill="#5C564D" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            14.8 m — Ground Plan · Scale 1:100
          </text>
          <text x="96" y="54" fill="#1C1A17" fontSize="11" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic">
            Pl. 06 — Vaulted Dispensary Plan
          </text>
          {/* Minimal north arrow */}
          <g transform="translate(528, 60)">
            <circle cx="0" cy="0" r="14" stroke="#5C564D" strokeWidth="0.8" />
            <path d="M0 -11L4 7L0 3L-4 7Z" fill="#1C1A17" />
            <text x="0" y="-17" textAnchor="middle" fill="#5C564D" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
              N
            </text>
          </g>
        </svg>
      )}

      {type === 'elevation-pavilion' && (
        <svg viewBox="0 0 600 450" className="w-full h-full" fill="none">
          {/* Sky/ground horizon datum */}
          <path d="M40 330H560" stroke="#1C1A17" strokeWidth="1.5" />
          <path d="M40 338H560M40 350H560" stroke="#DCD6CA" strokeWidth="0.8" />
          {/* Cantilevered roof slab */}
          <rect x="78" y="138" width="444" height="24" fill="#DDD7CA" stroke="#1C1A17" strokeWidth="1.8" />
          {/* Left solid laterite wall */}
          <rect x="96" y="162" width="136" height="168" fill="#E6E0D4" stroke="#1C1A17" strokeWidth="1.2" />
          {/* Hit-and-miss perforated laterite masonry pattern */}
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 7 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={252 + c * 28}
                y={178 + r * 24}
                width={18}
                height={12}
                stroke={r % 2 === 0 && c === 3 ? '#9E5A3C' : '#5C564D'}
                strokeWidth="0.85"
                fill={r % 2 === 0 ? '#DFD8CB' : 'none'}
              />
            ))
          )}
          {/* Vertical colonnade columns */}
          <rect x="232" y="162" width="12" height="168" stroke="#1C1A17" strokeWidth="1.2" fill="#EDE8DE" />
          <rect x="456" y="162" width="12" height="168" stroke="#1C1A17" strokeWidth="1.2" fill="#EDE8DE" />
          <rect x="492" y="162" width="12" height="168" stroke="#1C1A17" strokeWidth="1.2" fill="#EDE8DE" />
          {/* Horizontal section axis */}
          <path d="M40 162H560" stroke="#9E5A3C" strokeWidth="0.7" strokeDasharray="6 4" />
          {/* Elevation height markers */}
          <path d="M54 138V330M48 138H60M48 330H60" stroke="#5C564D" strokeWidth="0.8" />
          <text x="64" y="242" fill="#5C564D" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            3.8 m
          </text>
          <text x="300" y="388" textAnchor="middle" fill="#5C564D" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            South Courtyard Elevation — Perforated Laterite Screen
          </text>
          <text x="78" y="96" fill="#1C1A17" fontSize="11" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic">
            Pl. 07 — Dining Pavilion Elevation
          </text>
        </svg>
      )}

      {type === 'sequence-mayfair' && (
        <svg viewBox="0 0 600 450" className="w-full h-full" fill="none">
          {/* Fine construction lines */}
          <path d="M300 50V390" stroke="#9E5A3C" strokeWidth="0.8" strokeDasharray="5 5" />
          {/* Three nested axial portal frames suggesting enfilade depth */}
          <rect x="84" y="88" width="432" height="274" stroke="#1C1A17" strokeWidth="2" />
          <rect x="148" y="122" width="304" height="240" stroke="#1C1A17" strokeWidth="1.35" fill="#E9E3D7" />
          <rect x="208" y="156" width="184" height="206" stroke="#1C1A17" strokeWidth="1.1" fill="#E3DDD0" />
          <rect x="256" y="186" width="88" height="176" stroke="#5C564D" strokeWidth="0.9" fill="#DDD6C7" />
          {/* Floor perspective convergence lines */}
          <path d="M84 362L256 362M148 362L218 290M452 362L382 290" stroke="#C4BCAE" strokeWidth="0.8" />
          {/* Tall window reveal light wedge */}
          <path d="M276 218H324V316H276Z" fill="#F5F2EB" stroke="#9E5A3C" strokeWidth="1" />
          {/* Perspective horizon line */}
          <path d="M60 258H540" stroke="#C4BCAE" strokeWidth="0.7" />
          {/* Caption */}
          <text x="300" y="400" textAnchor="middle" fill="#5C564D" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            Axial Enfilade Section — 18.4 m Sightline
          </text>
          <text x="84" y="66" fill="#1C1A17" fontSize="11" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic">
            Pl. 08 — Portland Stone Portal Sequence
          </text>
        </svg>
      )}
    </div>
  );
}

interface MediaFrameProps {
  src?: string;
  alt?: string;
  plateType?: PlateType;
  fallbackTitle: string;
  aspectClass?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt = '',
  plateType,
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (plateType) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#EDE8DE]`}>
        <ArchitecturalPlate type={plateType} />
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#EDE8DE] border border-[#DCD6CA] flex items-center justify-center p-8 text-center`}
      >
        <div>
          <p className="font-serif italic text-lg text-[#1C1A17]">{fallbackTitle}</p>
          <p className="mt-1 text-xs text-[#5C564D]">Archival study plate</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#EDE8DE]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
      />
    </div>
  );
}
