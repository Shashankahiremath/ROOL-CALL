import React from 'react';

/**
 * AstroRollIcon - Official Brand Icon Component for AstroRoll (Galaxy Edition)
 * Renders a scalable vector squircle with cosmic gradients, orbital rings,
 * central celestial planet core, graduation cap & attendance verification crest.
 */
export default function AstroRollIcon({ size = 40, className = '', glow = true }) {
  return (
    <div 
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`} 
      style={{ width: size, height: size }}
    >
      <svg 
        viewBox="0 0 512 512" 
        width={size} 
        height={size} 
        className={`w-full h-full transition-transform duration-300 ${glow ? 'drop-shadow-[0_0_12px_rgba(99,102,241,0.5)]' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ari_bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0b0e2b" />
            <stop offset="50%" stop-color="#050614" />
            <stop offset="100%" stop-color="#02030a" />
          </linearGradient>

          <linearGradient id="ari_border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.85" />
            <stop offset="35%" stop-color="#818cf8" stop-opacity="0.5" />
            <stop offset="70%" stop-color="#c084fc" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.3" />
          </linearGradient>

          <radialGradient id="ari_neb_cyan" cx="25%" cy="30%" r="60%">
            <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.45" />
            <stop offset="60%" stop-color="#0284c7" stop-opacity="0.1" />
            <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
          </radialGradient>

          <radialGradient id="ari_neb_purp" cx="80%" cy="75%" r="55%">
            <stop offset="0%" stop-color="#a855f7" stop-opacity="0.5" />
            <stop offset="60%" stop-color="#6366f1" stop-opacity="0.15" />
            <stop offset="100%" stop-color="#4338ca" stop-opacity="0" />
          </radialGradient>

          <linearGradient id="ari_planet" x1="15%" y1="15%" x2="90%" y2="90%">
            <stop offset="0%" stop-color="#38bdf8" />
            <stop offset="30%" stop-color="#6366f1" />
            <stop offset="70%" stop-color="#4f46e5" />
            <stop offset="100%" stop-color="#1e1b4b" />
          </linearGradient>

          <linearGradient id="ari_ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.95" />
            <stop offset="35%" stop-color="#818cf8" stop-opacity="0.85" />
            <stop offset="70%" stop-color="#c084fc" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.5" />
          </linearGradient>

          <linearGradient id="ari_cap" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="40%" stop-color="#e0e7ff" />
            <stop offset="100%" stop-color="#a5b4fc" />
          </linearGradient>

          <linearGradient id="ari_check" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#34d399" />
            <stop offset="50%" stop-color="#10b981" />
            <stop offset="100%" stop-color="#059669" />
          </linearGradient>

          <clipPath id="ari_clip">
            <rect x="20" y="20" width="472" height="472" rx="110" ry="110" />
          </clipPath>
        </defs>

        {/* Base Squircle */}
        <rect x="20" y="20" width="472" height="472" rx="110" ry="110" fill="url(#ari_bg)" />

        <g clipPath="url(#ari_clip)">
          {/* Nebulae */}
          <rect x="20" y="20" width="472" height="472" fill="url(#ari_neb_cyan)" />
          <rect x="20" y="20" width="472" height="472" fill="url(#ari_neb_purp)" />

          {/* Stars & Twinkles */}
          <circle cx="110" cy="120" r="2.5" fill="#ffffff" opacity="0.8" />
          <circle cx="390" cy="110" r="3" fill="#c7d2fe" opacity="0.9" />
          <circle cx="360" cy="400" r="2" fill="#ffffff" opacity="0.7" />
          <circle cx="120" cy="380" r="2.8" fill="#67e8f9" opacity="0.75" />
          <path d="M 390 140 Q 390 155 375 155 Q 390 155 390 170 Q 390 155 405 155 Q 390 155 390 140 Z" fill="#67e8f9" opacity="0.85" />
          <path d="M 125 330 Q 125 340 115 340 Q 125 340 125 350 Q 125 340 135 340 Q 125 340 125 330 Z" fill="#c084fc" opacity="0.75" />

          {/* Back Orbit Ring */}
          <g transform="rotate(-26, 256, 260)">
            <ellipse cx="256" cy="260" rx="195" ry="54" fill="none" stroke="url(#ari_ring)" strokeWidth="14" opacity="0.45" strokeDasharray="0 660 400 0" />
          </g>

          {/* Celestial Sphere Core */}
          <circle cx="256" cy="256" r="122" fill="url(#ari_planet)" />
          <radialGradient id="ari_highlight" cx="35%" cy="30%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35" />
            <stop offset="60%" stop-color="#38bdf8" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#000000" stop-opacity="0" />
          </radialGradient>
          <circle cx="256" cy="256" r="122" fill="url(#ari_highlight)" />

          {/* Front Orbit Ring */}
          <g transform="rotate(-26, 256, 260)">
            <path d="M 61 260 A 195 54 0 0 0 451 260" fill="none" stroke="url(#ari_ring)" strokeWidth="15" strokeLinecap="round" />
            <path d="M 75 260 A 181 48 0 0 0 437 260" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.9" strokeLinecap="round" />
          </g>

          {/* Emblem: Graduation Cap + Attendance Badge */}
          <g transform="translate(256, 238)">
            {/* Mortarboard */}
            <polygon points="0,-68 84,-34 0,0 -84,-34" fill="url(#ari_cap)" />
            <polygon points="0,-68 84,-34 0,0 -84,-34" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.95" />
            <path d="M -44,-16 C -44,20 44,20 44,-16" fill="#1e1b4b" opacity="0.95" />
            <path d="M -44,-16 C -44,20 44,20 44,-16" fill="none" stroke="url(#ari_cap)" strokeWidth="3" />
            <path d="M 0,-34 C 45,-30 65,-10 68,14" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="68" cy="18" r="4.5" fill="#22d3ee" />
            <path d="M 68,18 L 68,36" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />

            {/* Attendance Checkmark Seal */}
            <g transform="translate(0, 42)">
              <circle cx="0" cy="0" r="34" fill="#030712" opacity="0.9" />
              <circle cx="0" cy="0" r="34" fill="none" stroke="url(#ari_check)" strokeWidth="3" />
              <path d="M -15,1 L -4,12 L 17,-9" fill="none" stroke="url(#ari_check)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M -15,1 L -4,12 L 17,-9" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
            </g>
          </g>

          {/* Gloss Glass Highlight */}
          <path d="M 50 60 Q 256 120 462 60 A 108 108 0 0 0 376 26 L 136 26 A 108 108 0 0 0 50 60 Z" fill="#ffffff" opacity="0.08" />

          {/* Border Rim */}
          <rect x="22" y="22" width="468" height="468" rx="108" ry="108" fill="none" stroke="url(#ari_border)" strokeWidth="3.5" />
        </g>
      </svg>
    </div>
  );
}
