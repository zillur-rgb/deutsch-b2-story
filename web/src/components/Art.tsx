import { getHero, heroName } from '@/lib/hero';
import type { SceneId } from '@/content/types';

interface Look {
  bg: string;
  skin: string;
  hair: string;
  shirt: string;
  style: 'short' | 'pony' | 'bob' | 'curly';
  beard?: boolean;
  glasses?: boolean;
}

const HERO_LOOKS: Record<'m' | 'f' | 'd', Look> = {
  m: { bg: '#dbe6f6', skin: '#c68c5a', hair: '#3a2a1e', shirt: '#3367a6', style: 'short' },
  f: { bg: '#f4e1ee', skin: '#d9a27a', hair: '#2a1b14', shirt: '#a04f8f', style: 'pony' },
  d: { bg: '#e4f1dc', skin: '#cf9a6e', hair: '#4a3020', shirt: '#4f8a3c', style: 'curly' },
};

/** The learner's character: Zillur in the original story, otherwise a look by form of address. */
export function heroLook(): Look {
  const h = getHero();
  return h.original ? LOOKS.Zillur : HERO_LOOKS[h.form];
}

const LOOKS: Record<string, Look> = {
  Zillur: { bg: '#cfe6d8', skin: '#a8683c', hair: '#1c1714', shirt: '#1f5b4a', style: 'short', beard: true },
  Lena: { bg: '#f8dccf', skin: '#f3cba8', hair: '#e2b04a', shirt: '#e0674f', style: 'pony' },
  'Frau Weber': { bg: '#e3dcf3', skin: '#ecc3a3', hair: '#a9a4a0', shirt: '#6b4fa0', style: 'bob', glasses: true },
  Karim: { bg: '#fbe9b7', skin: '#8b5631', hair: '#16110e', shirt: '#e8a521', style: 'curly' },
  Nora: { bg: '#fde2ea', skin: '#e9b48e', hair: '#7a2e3b', shirt: '#2b2b2b', style: 'bob' },
  'Frau Klein': { bg: '#dff0e6', skin: '#c98b62', hair: '#3a2418', shirt: '#2f8a75', style: 'pony', glasses: true },
  'Frau Sommer': { bg: '#fff0d6', skin: '#f0c9a6', hair: '#c4672f', shirt: '#2a7f8f', style: 'bob' },
  Jonas: { bg: '#e2ecd9', skin: '#e3b48c', hair: '#8a5a2b', shirt: '#4a6fa5', style: 'curly', beard: true },
  'Frau Wagner': { bg: '#efe3d0', skin: '#f1cdb0', hair: '#d9d4cf', shirt: '#8c5a7a', style: 'bob', glasses: true },
  Ana: { bg: '#fde6c8', skin: '#c98c5f', hair: '#2b1a12', shirt: '#2a9d8f', style: 'pony' },
  'Herr Yilmaz': { bg: '#dbe9e1', skin: '#c48a5c', hair: '#3b3330', shirt: '#b5523b', style: 'short', beard: true },
  'Frau Hansen': { bg: '#dfe4f3', skin: '#f0c9a8', hair: '#7a3b2a', shirt: '#2f3e66', style: 'bob' },
  'Herr Brandt': { bg: '#d6e4f5', skin: '#efc6a4', hair: '#6d4c35', shirt: '#2d5d9a', style: 'short', glasses: true },
};

function Person({ look, x = 0, y = 0, scale = 1 }: { look: Look; x?: number; y?: number; scale?: number }) {
  const { skin, hair, shirt, style } = look;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M10 64 C10 46 20 40 32 40 C44 40 54 46 54 64 Z" fill={shirt} />
      <rect x="27" y="33" width="10" height="9" rx="3" fill={skin} />
      {style === 'pony' && <path d="M44 18 C56 22 54 40 46 42 C50 32 48 26 44 24 Z" fill={hair} />}
      {style === 'bob' && <path d="M16 26 C14 10 50 8 48 26 L48 36 L42 36 L42 24 L22 24 L22 36 L16 36 Z" fill={hair} />}
      <circle cx="32" cy="24" r="13" fill={skin} />
      {style === 'short' && <path d="M19 22 C18 9 46 7 45 21 C40 15 30 13 19 22 Z" fill={hair} />}
      {style === 'pony' && <path d="M19 23 C18 9 46 8 45 22 C38 14 28 13 19 23 Z" fill={hair} />}
      {style === 'bob' && <path d="M19 22 C20 11 44 10 45 22 C38 16 27 15 19 22 Z" fill={hair} />}
      {style === 'curly' && (
        <g fill={hair}>
          {[20, 25, 31, 37, 43].map((cx, i) => (
            <circle key={cx} cx={cx} cy={i % 2 ? 11 : 14} r="6" />
          ))}
          <circle cx="18" cy="20" r="4" />
          <circle cx="46" cy="20" r="4" />
        </g>
      )}
      {look.beard && <path d="M21 26 C22 40 42 40 43 26 C40 32 24 32 21 26 Z" fill={hair} opacity=".85" />}
      <circle cx="27" cy="24" r="1.6" fill="#1d1a18" />
      <circle cx="37" cy="24" r="1.6" fill="#1d1a18" />
      <path d="M28 30 Q32 33 36 30" stroke="#5a2d1c" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {look.glasses && (
        <g stroke="#2b2b2b" strokeWidth="1.3" fill="none">
          <circle cx="27" cy="24" r="4" />
          <circle cx="37" cy="24" r="4" />
          <path d="M31 24 L33 24" />
        </g>
      )}
    </g>
  );
}

/** A friendly round portrait of a story character. */
export function Avatar({ who, size = 40 }: { who: string; size?: number }) {
  const look = who === heroName() ? heroLook() : LOOKS[who];
  if (!look) {
    return (
      <svg className="avatar" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#e9e2d2" />
        <path d="M18 20 h28 v26 h-28 z M32 20 v26" stroke="#7a6a4f" strokeWidth="3" fill="#fffaf0" />
      </svg>
    );
  }
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <clipPath id={`c-${who.replace(/\W/g, '')}`}>
        <circle cx="32" cy="32" r="32" />
      </clipPath>
      <g clipPath={`url(#c-${who.replace(/\W/g, '')})`}>
        <rect width="64" height="64" fill={look.bg} />
        <Person look={look} y={4} />
      </g>
    </svg>
  );
}


/** Flat illustrations for the places in the story. */
export function Scene({ id }: { id: SceneId }) {
  return (
    <svg className="scene" viewBox="0 0 360 200" role="img" aria-hidden="true">
      {scenes(heroLook())[id]}
    </svg>
  );
}

function scenes(Z: Look): Record<SceneId, React.ReactNode> {
  return {
  salon: (
    <>
      <rect width="360" height="200" fill="#fbeef2" />
      <rect y="160" width="360" height="40" fill="#d8c3b4" />
      {[40, 150, 260].map((x) => (
        <g key={x}>
          <ellipse cx={x + 30} cy="70" rx="30" ry="40" fill="#e8f2f7" stroke="#c9a96e" strokeWidth="5" />
          <rect x={x} y="118" width="60" height="8" rx="3" fill="#c9a96e" />
        </g>
      ))}
      <path d="M308 128 l10 -22 M318 128 l-10 -22" stroke="#555" strokeWidth="3" />
      <circle cx="306" cy="132" r="4" fill="none" stroke="#555" strokeWidth="2" />
      <circle cx="320" cy="132" r="4" fill="none" stroke="#555" strokeWidth="2" />
      <Person look={Z} x={120} y={100} scale={1.15} />
      <Person look={LOOKS.Nora} x={170} y={92} scale={1.25} />
    </>
  ),
  agency: (
    <>
      <rect width="360" height="200" fill="#e7eef6" />
      <rect x="20" y="20" width="110" height="60" rx="6" fill="#ffffff" stroke="#b9c8d8" strokeWidth="3" />
      <text x="75" y="48" textAnchor="middle" fontSize="15" fill="#2d5d9a" fontFamily="system-ui" fontWeight="700">
        BIZ
      </text>
      <text x="75" y="66" textAnchor="middle" fontSize="9" fill="#5f6d68" fontFamily="system-ui">
        Berufsberatung
      </text>
      <rect x="250" y="30" width="80" height="70" rx="4" fill="#cfe0ec" />
      <path d="M260 45 h60 M260 60 h45 M260 75 h55" stroke="#9ab3c8" strokeWidth="4" />
      <rect y="160" width="360" height="40" fill="#a8b6c4" />
      <rect x="110" y="128" width="150" height="10" rx="3" fill="#7a5c3e" />
      <rect x="170" y="116" width="34" height="12" rx="2" fill="#fff" />
      <Person look={Z} x={70} y={92} scale={1.15} />
      <Person look={LOOKS['Frau Weber']} x={225} y={92} scale={1.15} />
    </>
  ),
  fair: (
    <>
      <rect width="360" height="200" fill="#dff0ea" />
      <rect y="150" width="360" height="50" fill="#c9b89a" />
      <path d="M0 40 H360" stroke="#b8d8cc" strokeWidth="2" />
      {[
        ['#1f5b4a', 'IT'],
        ['#e0674f', 'Kita'],
        ['#6b4fa0', 'Klinik'],
      ].map(([c, label], i) => (
        <g key={label} transform={`translate(${20 + i * 115} 52)`}>
          <rect width="100" height="22" rx="4" fill={c} />
          <text x="50" y="16" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="system-ui" fontWeight="700">
            {label}
          </text>
          <rect y="22" width="100" height="76" fill="#fffaf0" />
          <rect x="10" y="70" width="80" height="28" fill={c} opacity=".25" />
        </g>
      ))}
      <Person look={Z} x={120} y={98} scale={1.25} />
      <Person look={LOOKS.Lena} x={170} y={98} scale={1.25} />
      <circle cx="320" cy="25" r="10" fill="#f2b134" />
    </>
  ),
  kita: (
    <>
      <rect width="360" height="200" fill="#fdf0d8" />
      <rect y="160" width="360" height="40" fill="#e7c48f" />
      <rect x="30" y="30" width="90" height="70" rx="6" fill="#bfe1f3" stroke="#fff" strokeWidth="6" />
      {['#e0674f', '#f2b134', '#3c9d6d', '#4a7fd0'].map((c, i) => (
        <rect key={c} x={150 + i * 26} y={140 - (i % 2) * 22} width="24" height="22" rx="3" fill={c} />
      ))}
      <rect x="250" y="95" width="80" height="50" rx="4" fill="#2b3a3c" />
      <rect x="256" y="101" width="68" height="36" fill="#7fd0c4" />
      <path d="M282 145 h16 l6 14 h-28 z" fill="#2b3a3c" />
      <text x="290" y="125" textAnchor="middle" fontSize="16" fill="#b3362c" fontFamily="system-ui" fontWeight="700">
        !
      </text>
      <Person look={LOOKS.Lena} x={60} y={110} scale={1.3} />
    </>
  ),
  clinic: (
    <>
      <rect width="360" height="200" fill="#eef6f7" />
      <rect y="160" width="360" height="40" fill="#b9d3d6" />
      <rect x="230" y="40" width="100" height="70" rx="6" fill="#ffffff" stroke="#c9dfe2" strokeWidth="4" />
      <rect x="272" y="52" width="16" height="46" fill="#e0674f" />
      <rect x="257" y="67" width="46" height="16" fill="#e0674f" />
      <rect x="30" y="118" width="150" height="16" rx="4" fill="#ffffff" stroke="#c9dfe2" strokeWidth="3" />
      <rect x="30" y="108" width="34" height="14" rx="4" fill="#dfeef5" />
      <path d="M40 134 v26 M170 134 v26" stroke="#9bb3b6" strokeWidth="5" />
      <Person look={Z} x={210} y={92} scale={1.2} />
      <Person look={LOOKS['Herr Brandt']} x={110} y={86} scale={1.15} />
    </>
  ),
  kitchen: (
    <>
      <rect width="360" height="200" fill="#fdf3e4" />
      <rect y="150" width="360" height="50" fill="#d7c2a5" />
      <rect x="20" y="118" width="320" height="12" fill="#b8bec2" />
      <rect x="20" y="130" width="320" height="20" fill="#9aa1a6" />
      <ellipse cx="70" cy="108" rx="26" ry="10" fill="#3f4549" />
      <rect x="44" y="92" width="52" height="16" rx="3" fill="#5a6166" />
      <path d="M60 80 q6 -10 0 -20 M76 80 q6 -10 0 -20" stroke="#c9c2b8" strokeWidth="3" fill="none" />
      <circle cx="290" cy="110" r="8" fill="#e0674f" />
      <circle cx="306" cy="112" r="7" fill="#3c9d6d" />
      <rect x="270" y="30" width="70" height="40" rx="4" fill="#ffffff" stroke="#e6d6bd" strokeWidth="3" />
      <Person look={Z} x={160} y={86} scale={1.2} />
      <Person look={LOOKS['Herr Brandt']} x={225} y={86} scale={1.15} />
    </>
  ),
  warehouse: (
    <>
      <rect width="360" height="200" fill="#eceae4" />
      <rect y="160" width="360" height="40" fill="#b6b0a2" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="20" y={40 + r * 40} width="120" height="6" fill="#3367a6" />
          {[0, 1, 2].map((c) => (
            <rect key={c} x={26 + c * 38} y={16 + r * 40} width="32" height="24" fill="#c9a26a" stroke="#a7834f" strokeWidth="2" />
          ))}
        </g>
      ))}
      <path d="M20 40 v120 M140 40 v120" stroke="#f2b134" strokeWidth="5" />
      <rect x="270" y="110" width="60" height="34" rx="4" fill="#f2b134" />
      <rect x="250" y="80" width="6" height="66" fill="#3f4549" />
      <circle cx="282" cy="148" r="9" fill="#2b2b2b" />
      <circle cx="318" cy="148" r="9" fill="#2b2b2b" />
      <Person look={Z} x={175} y={92} scale={1.2} />
      <Person look={LOOKS['Herr Brandt']} x={225} y={92} scale={1.1} />
    </>
  ),
  workshop: (
    <>
      <rect width="360" height="200" fill="#e9eef2" />
      <rect y="160" width="360" height="40" fill="#a99f8f" />
      <rect x="30" y="30" width="110" height="120" fill="#d9d3c7" stroke="#bcb3a3" strokeWidth="3" />
      <path d="M50 50 h70 v40 h-40 v40" stroke="#e0674f" strokeWidth="4" fill="none" />
      <rect x="112" y="80" width="18" height="24" rx="3" fill="#ffffff" stroke="#8b8478" strokeWidth="2" />
      <circle cx="117" cy="92" r="2" fill="#555" />
      <circle cx="125" cy="92" r="2" fill="#555" />
      <path d="M250 150 l40 -100 M330 150 l-40 -100" stroke="#7a5c3e" strokeWidth="6" />
      <path d="M262 120 h56 M272 95 h36" stroke="#7a5c3e" strokeWidth="5" />
      <Person look={Z} x={175} y={92} scale={1.2} />
      <Person look={LOOKS['Herr Brandt']} x={225} y={92} scale={1.1} />
    </>
  ),
  office: (
    <>
      <rect width="360" height="200" fill="#e6edf4" />
      <rect y="150" width="360" height="50" fill="#9aa9b5" />
      <rect x="250" y="40" width="70" height="110" rx="4" fill="#2b3a3c" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="258" y={50 + i * 19} width="54" height="13" rx="2" fill="#3f5457" />
          <circle cx="304" cy={56 + i * 19} r="2.5" fill={i % 2 ? '#6fd391' : '#f2b134'} />
        </g>
      ))}
      <rect x="40" y="120" width="170" height="10" fill="#7a5c3e" />
      <rect x="80" y="70" width="80" height="48" rx="4" fill="#2b3a3c" />
      <rect x="86" y="76" width="68" height="36" fill="#1f5b4a" />
      <path d="M92 86 h30 M92 94 h44 M92 102 h22" stroke="#9fe6c9" strokeWidth="3" />
      <Person look={Z} x={160} y={86} scale={1.2} />
    </>
  ),
  classroom: (
    <>
      <rect width="360" height="200" fill="#f3efe4" />
      <rect x="40" y="25" width="200" height="100" rx="6" fill="#2e5b4c" stroke="#8a6a44" strokeWidth="6" />
      <text x="60" y="65" fontSize="20" fill="#fff" fontFamily="system-ui">
        Hallo! · Guten Tag!
      </text>
      <text x="60" y="95" fontSize="18" fill="#d6e98a" fontFamily="system-ui">
        Deutsch ✓
      </text>
      <rect y="160" width="360" height="40" fill="#cdb894" />
      <Person look={Z} x={250} y={98} scale={1.2} />
      <Person look={LOOKS.Karim} x={295} y={104} scale={1.05} />
    </>
  ),
  cafe: (
    <>
      <rect width="360" height="200" fill="#f6e5d6" />
      <rect x="20" y="20" width="120" height="80" rx="8" fill="#cfe7f0" stroke="#fff" strokeWidth="6" />
      <rect y="160" width="360" height="40" fill="#b88a62" />
      <rect x="110" y="132" width="150" height="10" rx="4" fill="#6d4a30" />
      <path d="M150 120 h20 v12 h-20 z M200 120 h20 v12 h-20 z" fill="#fff" />
      <path d="M156 112 q4 -6 0 -12 M206 112 q4 -6 0 -12" stroke="#b9a08a" strokeWidth="2" fill="none" />
      <Person look={Z} x={60} y={92} scale={1.2} />
      <Person look={LOOKS.Karim} x={240} y={92} scale={1.2} />
    </>
  ),
  home: (
    <>
      <rect width="360" height="200" fill="#e9e4f3" />
      <rect y="150" width="360" height="50" fill="#b9a7cf" />
      <rect x="230" y="60" width="44" height="90" rx="3" fill="#2b3a3c" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="262" cy={76 + i * 22} r="3" fill="#6fd391" />
      ))}
      <rect x="280" y="90" width="44" height="60" rx="3" fill="#3f5457" />
      <rect x="40" y="122" width="150" height="8" fill="#7a5c3e" />
      <path d="M70 120 h70 l8 -36 h-70 z" fill="#2b3a3c" />
      <path d="M84 92 h50 M82 102 h38" stroke="#9fe6c9" strokeWidth="3" />
      <Person look={Z} x={150} y={88} scale={1.2} />
      <circle cx="330" cy="30" r="12" fill="#fffbe6" />
    </>
  ),
  };
}
