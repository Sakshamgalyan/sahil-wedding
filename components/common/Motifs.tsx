import React from "react";

interface MotifProps {
  className?: string;
}

/**
 * Bespoke SVG Lord Ganesha emblem inspired by Page 1 of the wedding invitation:
 * warm ivory, champagne gold, and deep maroon line work with lotus petals & vines.
 */
export function GaneshaEmblem({ className = "w-44 h-52" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 260 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Auspicious Lord Ganesha Motif"
      role="img"
    >
      {/* Warm divine golden aura behind Ganesha */}
      <defs>
        <radialGradient id="ganeshaAura" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#DFC07C" stopOpacity="0.34" />
          <stop offset="60%" stopColor="#DFC07C" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FCF8EE" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dhotiGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAD08D" />
          <stop offset="55%" stopColor="#C9A252" />
          <stop offset="100%" stopColor="#9B752E" />
        </linearGradient>
      </defs>
      <circle cx="130" cy="145" r="112" fill="url(#ganeshaAura)" />

      {/* Surrounding delicate lotus & vine aureole */}
      <g stroke="#C29B4E" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {/* Top lotus */}
        <path d="M130 16 C124 26 125 36 130 40 C135 36 136 26 130 16Z" fill="#FAF2DE" />
        <path d="M130 40 C119 37 113 29 116 21 C122 25 126 32 130 40Z" fill="#FAF2DE" />
        <path d="M130 40 C141 37 147 29 144 21 C138 25 134 32 130 40Z" fill="#FAF2DE" />
        {/* Bottom lotus */}
        <path d="M130 284 C124 274 125 264 130 260 C135 264 136 274 130 284Z" fill="#FAF2DE" />
        <path d="M130 260 C119 263 113 271 116 279 C122 275 126 268 130 260Z" fill="#FAF2DE" />
        <path d="M130 260 C141 263 147 271 144 279 C138 275 134 268 130 260Z" fill="#FAF2DE" />
        {/* Symmetrical side vines */}
        <path d="M108 32 C72 44 48 80 46 124 C45 150 56 176 48 206 C42 228 58 258 96 268" />
        <path d="M152 32 C188 44 212 80 214 124 C215 150 204 176 212 206 C218 228 202 258 164 268" />
        {/* Side lotuses */}
        <path d="M36 184 C24 180 18 190 24 200 C32 198 37 191 36 184Z" fill="#FAF2DE" />
        <path d="M36 184 C42 174 52 177 50 188 C45 192 40 189 36 184Z" fill="#FAF2DE" />
        <path d="M224 184 C236 180 242 190 236 200 C228 198 223 191 224 184Z" fill="#FAF2DE" />
        <path d="M224 184 C218 174 208 177 210 188 C215 192 220 189 224 184Z" fill="#FAF2DE" />
        {/* Small vine swirls */}
        <path d="M62 82 C52 78 52 66 62 66 C69 66 71 74 65 77" />
        <path d="M198 82 C208 78 208 66 198 66 C191 66 189 74 195 77" />
        <path d="M66 238 C56 244 58 255 68 254 C74 253 75 246 70 243" />
        <path d="M194 238 C204 244 202 255 192 254 C186 253 185 246 190 243" />
      </g>

      {/* Crown (Mukut) & Halo */}
      <g stroke="#5E1518" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M84 95 C84 62 176 62 176 95"
          stroke="#C29B4E"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        <path
          d="M104 90 L110 66 L130 52 L150 66 L156 90 Z"
          fill="#DFC07C"
        />
        <path d="M114 76 L146 76" stroke="#72191C" strokeWidth="1.3" />
        <circle cx="130" cy="48" r="4" fill="#C29B4E" />
        <circle cx="130" cy="68" r="3" fill="#72191C" />

        {/* Ears */}
        <path
          d="M100 94 C78 86 68 106 75 124 C81 138 95 138 102 126"
          fill="#FCF8EE"
        />
        <path
          d="M160 94 C182 86 192 106 185 124 C179 138 165 138 158 126"
          fill="#FCF8EE"
        />
        <path d="M84 108 C79 112 80 122 88 124" stroke="#C29B4E" strokeWidth="1.2" />
        <path d="M176 108 C181 112 180 122 172 124" stroke="#C29B4E" strokeWidth="1.2" />

        {/* Head & Trunk */}
        <path
          d="M102 96 C102 78 158 78 158 96 C161 115 155 133 140 138 C134 148 134 161 144 163 C151 164 154 157 148 153"
          fill="#FCF8EE"
        />
        <path
          d="M120 137 C118 152 121 171 141 171 C154 171 160 160 154 151"
          fill="#FCF8EE"
        />
        {/* Tilak & Eyes */}
        <path d="M126 92 L126 101 M134 92 L134 101 M126 101 Q130 104 134 101" stroke="#72191C" strokeWidth="1.4" />
        <circle cx="130" cy="96" r="1.5" fill="#72191C" />
        <path d="M112 110 Q117 107 122 110" stroke="#5E1518" strokeWidth="1.6" />
        <path d="M138 110 Q143 107 148 110" stroke="#5E1518" strokeWidth="1.6" />
        <circle cx="117" cy="112" r="1.7" fill="#5E1518" />
        <circle cx="143" cy="112" r="1.7" fill="#5E1518" />

        {/* Torso & Necklaces */}
        <path
          d="M100 136 C86 154 88 186 104 198 C120 208 144 208 158 196 C172 184 172 152 158 136"
          fill="#FCF8EE"
        />
        <path d="M108 140 C118 155 142 155 152 140" stroke="#C29B4E" strokeWidth="2.2" />
        <path d="M103 145 C118 168 142 168 157 145" stroke="#C29B4E" strokeWidth="1.6" strokeDasharray="2 2.5" />

        {/* Upper Left Arm (Parashu/Axe) */}
        <path d="M98 140 C82 132 74 118 76 106" fill="none" />
        <path d="M66 96 L84 114" stroke="#72191C" strokeWidth="2.4" />
        <path d="M64 98 C58 92 64 82 74 86 L68 98 Z" fill="#DFC07C" />

        {/* Upper Right Arm (Pasha/Noose) */}
        <path d="M162 140 C178 132 186 118 184 106" fill="none" />
        <ellipse cx="187" cy="94" rx="7" ry="11" stroke="#C29B4E" strokeWidth="2.2" />

        {/* Lower Left Blessing Hand (Abhaya) */}
        <path d="M94 158 C82 164 78 176 88 180 C95 182 100 175 100 166" fill="#FCF8EE" />
        <circle cx="91" cy="171" r="2.2" stroke="#72191C" strokeWidth="1.1" fill="none" />

        {/* Lower Right Hand with Modak */}
        <path d="M166 158 C178 164 182 178 171 182 C164 184 159 177 160 168" fill="#FCF8EE" />
        <path d="M166 173 L172 163 L178 173 Z" fill="#C29B4E" />

        {/* Golden Dhoti & Seated Legs */}
        <path
          d="M94 192 C78 202 74 226 94 234 C112 240 128 232 132 222 C136 232 152 240 168 234 C186 226 182 202 166 192 Z"
          fill="url(#dhotiGold)"
        />
        <path
          d="M116 218 L130 245 L144 218 Z"
          fill="#72191C"
        />
        <circle cx="130" cy="204" r="5" fill="#FCF8EE" stroke="#72191C" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/**
 * Traditional Swastika symbol printed at the top of the invitation cards.
 */
export function SwastikaMotif({ className = "w-5 h-5" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4V28M4 16H28M16 4H26M28 16V26M16 28H6M4 16V6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <circle cx="11" cy="11" r="1.3" fill="currentColor" />
      <circle cx="21" cy="11" r="1.3" fill="currentColor" />
      <circle cx="11" cy="21" r="1.3" fill="currentColor" />
      <circle cx="21" cy="21" r="1.3" fill="currentColor" />
    </svg>
  );
}

/**
 * Oval maroon-framed folded hands (Namaste) badge beneath "राधा स्वामी".
 */
export function NamasteBadge({ className = "w-9 h-7" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 44 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="22"
        cy="16"
        rx="20"
        ry="13.5"
        fill="#FCF8EE"
        stroke="#72191C"
        strokeWidth="1.6"
      />
      <path
        d="M22 6.5 L16.5 18 L18.5 23.5 L22 22 L25.5 23.5 L27.5 18 L22 6.5Z"
        fill="#DFC07C"
        stroke="#72191C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M22 6.5 V22" stroke="#72191C" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Rotating subtle Indian mandala backdrop for hero and ceremonial sections.
 */
export function MandalaBackdrop({ className = "w-[520px] h-[520px]" }: MotifProps) {
  const spokes = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="190" stroke="#C29B4E" strokeWidth="0.7" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="158" stroke="#C29B4E" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="120" stroke="#72191C" strokeWidth="0.7" strokeDasharray="2 5" />
      <circle cx="200" cy="200" r="82" stroke="#C29B4E" strokeWidth="0.8" />
      {spokes.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 18 C210 46 210 72 200 94 C190 72 190 46 200 18Z"
            stroke="#C29B4E"
            strokeWidth="0.75"
          />
          <path
            d="M200 94 C206 112 206 124 200 138 C194 124 194 112 200 94Z"
            stroke="#72191C"
            strokeWidth="0.65"
          />
          <circle cx="200" cy="46" r="2" fill="#C29B4E" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Corner gold ornament matching traditional Indian wedding card borders.
 */
export function CornerOrnament({ className = "w-10 h-10" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 44 V14 C4 8.5 8.5 4 14 4 H44"
        stroke="#C29B4E"
        strokeWidth="1.5"
      />
      <path
        d="M10 34 V16 C10 12.7 12.7 10 16 10 H34"
        stroke="#72191C"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="14" cy="14" r="2.2" fill="#C29B4E" />
      <path d="M14 21 C18 21 21 18 21 14" stroke="#C29B4E" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Circular Maroon & Gold Wax Seal with S & M Monogram for the opening envelope.
 */
export function WaxSealMonogram({
  initials = "S & M",
  className = "w-24 h-24",
}: MotifProps & { initials?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`Wedding Seal ${initials}`}
      role="img"
    >
      <defs>
        <radialGradient id="waxGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#9A272C" />
          <stop offset="55%" stopColor="#72191C" />
          <stop offset="100%" stopColor="#460C0E" />
        </radialGradient>
        <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0D898" />
          <stop offset="50%" stopColor="#C29B4E" />
          <stop offset="100%" stopColor="#8E6B27" />
        </linearGradient>
      </defs>
      {/* Organic wax outer edge */}
      <path
        d="M60 6 C72 6 82 9 91 16 C101 23 111 33 113 46 C115 58 114 70 109 81 C104 93 94 104 82 110 C70 115 54 116 41 111 C28 106 16 97 10 84 C5 71 5 55 9 42 C13 28 24 17 37 11 C45 7 52 6 60 6Z"
        fill="url(#waxGrad)"
        stroke="url(#goldRim)"
        strokeWidth="2"
      />
      {/* Inner embossed gold ring */}
      <circle cx="60" cy="60" r="41" stroke="url(#goldRim)" strokeWidth="1.5" />
      <circle
        cx="60"
        cy="60"
        r="36"
        stroke="#DFC07C"
        strokeWidth="0.9"
        strokeDasharray="2.5 3"
      />
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fill="#FAF2DE"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="600"
        fontSize="24"
        letterSpacing="1.5"
      >
        {initials}
      </text>
    </svg>
  );
}
