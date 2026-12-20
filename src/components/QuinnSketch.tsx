import { useId } from 'react';

interface Props {
  className?: string;
  title?: string;
}

/**
 * Gezeichnetes Bild von Quinn (nach Fotovorlage von Annas Squishmallow):
 * pfirsichrosa Känguru, eiförmiger Körper, aufrechte Ohren mit weißer
 * Innenseite, schwarze Knopfaugen, rundes weißes Maul mit rosa Nase,
 * flauschiger weißer Bauch. Bewusst als Zeichnung, nicht als Foto.
 */
export function QuinnSketch({ className, title = 'Zeichnung von Quinn' }: Props) {
  const uid = useId().replace(/:/g, '');
  const id = (s: string) => `${s}-${uid}`;

  return (
    <svg className={className} viewBox="0 0 240 300" role="img" aria-label={title}>
      <defs>
        {/* leicht unruhige Linien wie von Hand gezeichnet */}
        <filter id={id('hand')} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
        {/* Fell des Bauchs: ausgefranste Kante */}
        <filter id={id('fluff')} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
        {/* Papierstruktur der Kolorierung */}
        <filter id={id('wash')}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 0.95" result="grain" />
          <feComposite in="SourceGraphic" in2="grain" operator="in" />
        </filter>
        <radialGradient id={id('body')} cx="40%" cy="38%" r="70%">
          <stop offset="0" stopColor="#f6c3ab" />
          <stop offset="0.65" stopColor="#efab8f" />
          <stop offset="1" stopColor="#d98e72" />
        </radialGradient>
        <linearGradient id={id('ear')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3b79d" />
          <stop offset="1" stopColor="#e39d80" />
        </linearGradient>
        <clipPath id={id('clip')}>
          <path d="M120 60 C171 60 199 110 203 170 C207 236 179 279 120 279 C61 279 33 236 37 170 C41 110 69 60 120 60 Z" />
        </clipPath>
      </defs>

      {/* Schatten am Boden */}
      <ellipse cx="122" cy="284" rx="78" ry="7" fill="#2a2318" opacity="0.14" />

      {/* Ohren (hinter dem Körper) */}
      <g filter={`url(#${id('hand')})`} stroke="#5b3a2e" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M80 84 C68 58 68 24 84 10 C100 16 110 48 106 80 Z" fill={`url(#${id('ear')})`} />
        <path d="M86 72 C78 52 78 30 86 20 C96 26 101 48 100 70 Z" fill="#fbf4ec" strokeWidth="1.2" stroke="#b98a76" />
        <path d="M160 84 C172 58 172 24 156 10 C140 16 130 48 134 80 Z" fill={`url(#${id('ear')})`} />
        <path d="M154 72 C162 52 162 30 154 20 C144 26 139 48 140 70 Z" fill="#fbf4ec" strokeWidth="1.2" stroke="#b98a76" />
      </g>

      {/* Körper */}
      <g filter={`url(#${id('hand')})`}>
        <path
          d="M120 60 C171 60 199 110 203 170 C207 236 179 279 120 279 C61 279 33 236 37 170 C41 110 69 60 120 60 Z"
          fill={`url(#${id('body')})`}
          stroke="#5b3a2e"
          strokeWidth="2.6"
        />
      </g>

      {/* Schraffur auf der Schattenseite */}
      <g clipPath={`url(#${id('clip')})`} stroke="#a8644c" strokeWidth="0.8" opacity="0.2" strokeLinecap="round">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1={176 + i * 3} y1={120 + i * 8} x2={206 + i * 3} y2={96 + i * 8} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`b${i}`} x1={56 + i * 14} y1={276} x2={70 + i * 14} y2={262} />
        ))}
      </g>

      {/* Kolorierungskörnung */}
      <path
        d="M120 60 C171 60 199 110 203 170 C207 236 179 279 120 279 C61 279 33 236 37 170 C41 110 69 60 120 60 Z"
        fill="#c98468"
        opacity="0.18"
        filter={`url(#${id('wash')})`}
      />

      {/* Bauch (innerhalb der Körperkontur) */}
      <g clipPath={`url(#${id('clip')})`}>
      <g filter={`url(#${id('fluff')})`}>
        <path
          d="M54 230 C52 198 94 190 120 190 C146 190 188 198 186 230 C186 262 160 276 120 276 C80 276 54 262 54 230 Z"
          fill="#fbf6ef"
          stroke="#8f6a5c"
          strokeWidth="1.6"
        />
      </g>
      </g>
      <g stroke="#c9b6a8" strokeWidth="1" strokeLinecap="round" opacity="0.8">
        <path d="M70 206 l-2 6 M84 199 l-1 6 M100 195 l-1 6 M116 193 l0 6 M132 194 l1 6 M148 197 l1 6 M164 202 l2 6 M176 210 l2 6" />
      </g>

      <path
        d="M120 60 C171 60 199 110 203 170 C207 236 179 279 120 279 C61 279 33 236 37 170 C41 110 69 60 120 60 Z"
        fill="none" stroke="#5b3a2e" strokeWidth="2.6" filter={`url(#${id('hand')})`}
      />

      {/* Augen */}
      <g filter={`url(#${id('hand')})`}>
        <ellipse cx="82" cy="160" rx="8.5" ry="9.5" fill="#17110e" />
        <ellipse cx="158" cy="160" rx="8.5" ry="9.5" fill="#17110e" />
      </g>
      <circle cx="79.5" cy="156.5" r="2.2" fill="#fff" opacity="0.85" />
      <circle cx="155.5" cy="156.5" r="2.2" fill="#fff" opacity="0.85" />

      {/* Maul: runder Aufnäher mit Ziernaht */}
      <g filter={`url(#${id('hand')})`}>
        <circle cx="120" cy="170" r="24" fill="#fbf4ec" stroke="#c78b76" strokeWidth="2" />
        <path d="M98 160 C104 148 136 148 142 160 L124 166 L116 166 Z" fill="#f2b8a0" />
        <circle cx="120" cy="170" r="20.5" fill="none" stroke="#d7a493" strokeWidth="0.9" strokeDasharray="2 2.4" />
        <path d="M111.5 161 Q120 158.5 128.5 161 Q125 168 120 171 Q115 168 111.5 161 Z" fill="#e07a52" stroke="#a9502f" strokeWidth="1" />
        <path d="M120 171 L120 190" stroke="#a9502f" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M112 164 L100 180 M128 164 L140 180" stroke="#d7a493" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* zarte Wangenröte */}
      <ellipse cx="72" cy="182" rx="10" ry="5" fill="#e88f78" opacity="0.18" />
      <ellipse cx="168" cy="182" rx="10" ry="5" fill="#e88f78" opacity="0.18" />
    </svg>
  );
}
