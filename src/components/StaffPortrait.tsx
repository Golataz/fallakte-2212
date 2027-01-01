import type { PersonId } from '../puzzles/nt04';

const INK = '#3a2c24';

/** Nach Fotos gezeichnet: weiße Katze, getigerte Flecken an Ohren und Stirn, rosa Nase. */
function Micky() {
  return (
    <>
      <path d="M22 80 C22 62 30 56 40 56 C50 56 58 62 58 80 Z" fill="#fbf8f2" />
      <path d="M17 32 L15 8 L33 19 Z" fill="#6d5d4c" /><path d="M63 32 L65 8 L47 19 Z" fill="#6d5d4c" />
      <path d="M19 25 L18.5 14 L27 20 Z M61 25 L61.5 14 L53 20 Z" fill="#d9a998" stroke="none" />
      <path d="M40 16 C56 16 66 26 66 40 C66 54 54 62 40 62 C26 62 14 54 14 40 C14 26 24 16 40 16 Z" fill="#fbf8f2" />
      <g stroke="none" fill="#75644f">
        <path d="M39 17 C25 17 15 27 15 40 C15 45 17 49 20 52 C27 49 33 44 35 37 C37 30 38 24 39 17 Z" />
        <path d="M45 17 C56 18 65 27 65 40 C65 44 64 47 62 50 C55 46 50 41 48 34 C46 28 45 22 45 17 Z" />
      </g>
      <path d="M25 22 L28 30 M31 18.5 L33 27 M55 22 L52 30 M49 18.5 L49 26 M17 38 L24 39 M18 45 L25 43 M63 38 L57 39" stroke="#3b3027" strokeWidth="2" />
      <ellipse cx="28" cy="38" rx="5" ry="4.6" fill="#a9b07a" strokeWidth="1.3" /><ellipse cx="53" cy="38" rx="5" ry="4.6" fill="#a9b07a" strokeWidth="1.3" />
      <ellipse cx="28" cy="38" rx="2" ry="3.8" fill="#17110e" stroke="none" /><ellipse cx="53" cy="38" rx="2" ry="3.8" fill="#17110e" stroke="none" />
      <path d="M37 47 L44 47 L40.5 51 Z" fill="#e79a98" strokeWidth="1" />
      <path d="M40.5 51 V53.5 M40.5 53.5 C38 56.5 34 56 33 54 M40.5 53.5 C43 56.5 47 56 48 54" fill="none" strokeWidth="1.3" />
      <path d="M29 50 L10 47 M29 53 L11 55 M52 50 L71 47 M52 53 L70 55" strokeWidth="0.7" opacity="0.7" />
    </>
  );
}

function Evoli() {
  return (
    <>
      <path d="M24 34 C10 28 2 14 4 4 C16 5 29 14 33 26 Z" fill="#b98046" /><path d="M56 34 C70 28 78 14 76 4 C64 5 51 14 47 26 Z" fill="#b98046" />
      <path d="M23 29 C14 24 8 15 8 8 C16 10 25 17 28 25 Z M57 29 C66 24 72 15 72 8 C64 10 55 17 52 25 Z" fill="#5c3b2b" stroke="none" />
      <path d="M12 80 L15 68 L10 64 L20 60 L40 56 L60 60 L70 64 L65 68 L68 80 Z" fill="#f6ead0" />
      <path d="M40 20 C55 20 63 31 63 43 C63 56 53 63 40 63 C27 63 17 56 17 43 C17 31 25 20 40 20 Z" fill="#cf9655" />
      <path d="M33 21 L36 13 L40 19 L45 12 L47 21" fill="#cf9655" />
      <path d="M24 42 C26 46 32 46 34 42 M46 42 C48 46 54 46 56 42" fill="none" strokeWidth="2.2" />
      <path d="M38 49 L42 49 L40 51.5 Z" fill={INK} />
      <path d="M33 54 C36 57.5 44 57.5 47 54" fill="none" strokeWidth="1.4" />
    </>
  );
}

function Robbi() {
  return (
    <>
      <path d="M16 80 C16 64 26 58 40 58 C54 58 64 64 64 80 Z" fill="#a9afb0" />
      <path d="M40 12 C56 12 64 25 64 39 C64 54 54 62 40 62 C26 62 16 54 16 39 C16 25 24 12 40 12 Z" fill="#b4babb" />
      <ellipse cx="33" cy="45" rx="10.5" ry="9.5" fill="#f1e6d2" strokeWidth="1.2" /><ellipse cx="47" cy="45" rx="10.5" ry="9.5" fill="#f1e6d2" strokeWidth="1.2" />
      <circle cx="28" cy="30" r="3.2" fill="#17110e" stroke="none" /><circle cx="52" cy="30" r="3.2" fill="#17110e" stroke="none" />
      <ellipse cx="40" cy="38.5" rx="4" ry="2.8" fill="#2c2421" />
      <path d="M33 50 C36 53 44 53 47 50" fill="none" strokeWidth="1.3" />
      <path d="M17 60 C29 67 51 67 63 60 L65 68 C52 75 28 75 15 68 Z" fill="#c2402f" />
      <path d="M51 69 L60 67 L63 80 H53 Z" fill="#c2402f" />
    </>
  );
}

function Grimbart() {
  return (
    <>
      <path d="M17 80 C17 64 27 58 40 58 C53 58 63 64 63 80 Z" fill="#77777a" />
      <circle cx="21" cy="21" r="7.5" fill="#2b2928" /><circle cx="59" cy="21" r="7.5" fill="#2b2928" />
      <path d="M40 13 C55 13 64 25 63 37 C62 51 50 63 40 63 C30 63 18 51 17 37 C16 25 25 13 40 13 Z" fill="#f2efe8" />
      <path d="M26 17 C31 15 34 18 34 24 C34 36 32 47 27 53 C21 48 17 41 17 35 C17 28 20 21 26 17 Z M54 17 C49 15 46 18 46 24 C46 36 48 47 53 53 C59 48 63 41 63 35 C63 28 60 21 54 17 Z" fill="#2b2928" stroke="none" />
      <circle cx="27" cy="35" r="3" fill="#f2efe8" stroke="none" /><circle cx="53" cy="35" r="3" fill="#f2efe8" stroke="none" />
      <circle cx="27.5" cy="35.5" r="1.8" fill="#17110e" stroke="none" /><circle cx="52.5" cy="35.5" r="1.8" fill="#17110e" stroke="none" />
      <ellipse cx="40" cy="52" rx="5" ry="3.6" fill="#2b2928" /><path d="M35 58 C38 60 42 60 45 58" fill="none" strokeWidth="1.3" />
    </>
  );
}

function Edda() {
  return (
    <>
      <path d="M15 80 C14 60 24 52 40 52 C56 52 66 60 65 80 Z" fill="#8a6a48" />
      <path d="M17 28 L16 9 L32 17 C37 15 43 15 48 17 L64 9 L63 28 C67 44 56 60 40 60 C24 60 13 44 17 28 Z" fill="#9a7853" />
      <circle cx="29" cy="35" r="11.5" fill="#f0e2c4" strokeWidth="1.2" /><circle cx="51" cy="35" r="11.5" fill="#f0e2c4" strokeWidth="1.2" />
      <circle cx="30" cy="35" r="6" fill="#d9952f" strokeWidth="1" /><circle cx="50" cy="35" r="6" fill="#d9952f" strokeWidth="1" />
      <circle cx="30" cy="35" r="3.2" fill="#17110e" stroke="none" /><circle cx="50" cy="35" r="3.2" fill="#17110e" stroke="none" />
      <path d="M36.5 42 L43.5 42 L40 51 Z" fill="#d6a13c" />
      <path d="M28 66 q4 4 8 0 q4 4 8 0 q4 4 8 0 M32 73 q4 4 8 0 q4 4 8 0" fill="none" stroke="#e5cfa4" strokeWidth="1.5" />
    </>
  );
}

const FACES = { micky: Micky, evoli: Evoli, robbi: Robbi, grimbart: Grimbart, edda: Edda };

/** Kleines gezeichnetes Dienstporträt. */
export function StaffPortrait({ id, className }: { id: PersonId; className?: string }) {
  const Face = FACES[id];
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden>
      <rect width="80" height="80" fill="#e4d5b2" />
      <g stroke={INK} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><Face /></g>
    </svg>
  );
}
