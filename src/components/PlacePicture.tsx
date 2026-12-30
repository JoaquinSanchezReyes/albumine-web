import type { ReactNode } from 'react';

import type { Place } from '../lib/game';

/** Dibujos en el estilo del ícono: luz desde la derecha, sol crema y planos de color. */
const SCENES: Record<Place['picture'], ReactNode> = {
  campanil: (
    <>
      <rect width="100" height="100" fill="#F0A36B" />
      <circle cx="77" cy="24" r="10" fill="#FFF4D6" />
      <path d="M0 70Q22 52 46 64T100 56V100H0Z" fill="#1F8F78" />
      <path d="M41 100V26H59V100Z" fill="#FFF4D6" />
      <path d="M41 100V26H48V100Z" fill="#FFC27A" />
      <path d="M43 26V19H57V26ZM46 19V13H54V19Z" fill="#FFF4D6" />
      <path d="M43 26V19H47V26ZM46 19V13H48.5V19Z" fill="#FFC27A" />
      <path d="M45 32H47V46H45ZM49 32H51V46H49ZM53 32H55V46H53ZM49 52H51V82H49Z" fill="#9A4B16" />
      <path d="M0 88Q14 78 28 86T62 90T100 82V100H0Z" fill="#0B4F42" />
      <circle cx="16" cy="82" r="11" fill="#0B4F42" />
      <circle cx="84" cy="81" r="12" fill="#0B4F42" />
    </>
  ),
  plaza: (
    <>
      <rect width="100" height="100" fill="#C4A2EE" />
      <circle cx="77" cy="24" r="10" fill="#FFF4D6" />
      <path d="M0 48H18V40H34V54H66V44H82V50H100V100H0Z" fill="#6B3FA0" opacity=".55" />
      <circle cx="10" cy="62" r="17" fill="#1F8F78" />
      <circle cx="91" cy="60" r="18" fill="#1F8F78" />
      <rect y="76" width="100" height="24" fill="#FFF4D6" />
      <path d="M46.500 72V34H53.500V72Z" fill="#FFF4D6" />
      <path d="M46.500 72V34H49.500V72Z" fill="#FFC27A" />
      <path d="M44 34V31H56V34Z" fill="#FFF4D6" />
      <path d="M47 31L48.500 21H51.500L53 31ZM51 23L56 17L57 18L52.500 25Z" fill="#0B4F42" />
      <circle cx="50" cy="18.500" r="2.500" fill="#0B4F42" />
      <path d="M36 72H64L61 78H39Z" fill="#6B3FA0" />
      <path d="M22 80H78L73 91H27Z" fill="#6B3FA0" />
      <ellipse cx="50" cy="80" rx="28" ry="4" fill="#8DBBF2" />
      <path d="M38 73Q30 68 29 79M62 73Q70 68 71 79" fill="none" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" />
    </>
  ),
  catedral: (
    <>
      <rect width="100" height="100" fill="#FFC27A" />
      <circle cx="50" cy="26" r="11" fill="#FFF4D6" />
      <path d="M0 74L20 58L42 74L70 54L100 72V100H0Z" fill="#F0A36B" />
      <path d="M20 92V32H36V48H64V32H80V92Z" fill="#fff" />
      <path d="M20 92V32H26V92ZM64 92V32H70V92Z" fill="#F0A36B" />
      <path d="M18 32V28H38V32ZM62 32V28H82V32ZM36 48L50 40L64 48Z" fill="#9A4B16" />
      <path d="M49.200 40V31H50.800V40ZM46.500 34H53.500V35.600H46.500Z" fill="#9A4B16" />
      <path d="M29 38H33V50H29ZM73 38H77V50H73ZM29 58H33V72H29ZM73 58H77V72H73Z" fill="#9A4B16" />
      <circle cx="50" cy="58" r="5" fill="#1F5FA8" />
      <path d="M43 92V77A7 7 0 0 1 57 77V92Z" fill="#9A4B16" />
      <path d="M0 90H100V100H0Z" fill="#0B4F42" />
    </>
  ),
  mirador: (
    <>
      <rect width="100" height="100" fill="#8DBBF2" />
      <circle cx="78" cy="22" r="10" fill="#FFF4D6" />
      <path d="M0 62Q30 50 58 60T100 56V100H0Z" fill="#1F5FA8" opacity=".6" />
      <path d="M0 92Q40 54 100 80V100H0Z" fill="#1F8F78" />
      <path d="M36 76V34H58V76Z" fill="#FFF4D6" />
      <path d="M36 76V34H44V76Z" fill="#F0A36B" />
      <path d="M33 34V24H37V28H42V24H46V28H49V24H53V28H57V24H61V34Z" fill="#9A4B16" />
      <path d="M49 40H53V48H49ZM49 54H53V60H49Z" fill="#1F5FA8" />
      <path d="M46 78V70A4 4 0 0 1 54 70V78Z" fill="#9A4B16" />
      <path d="M0 100V84L8 70L16 86L23 74L32 92L62 90L72 74L80 88L89 72L100 90V100Z" fill="#0B4F42" />
    </>
  ),
  cascada: (
    <>
      <rect width="100" height="100" fill="#8FD18F" />
      <circle cx="80" cy="18" r="9" fill="#FFF4D6" />
      <path d="M0 24Q22 12 42 26H60Q80 22 100 38V100H0Z" fill="#1F8F78" />
      <path d="M0 40Q24 32 38 44V100H0ZM100 50Q78 42 63 46V100H100Z" fill="#0B4F42" />
      <path d="M41 28Q50 24 61 28L64 86H36Z" fill="#fff" />
      <path d="M41 28H47L45 86H36ZM54 40L56 86H52Z" fill="#8DBBF2" />
      <ellipse cx="50" cy="88" rx="40" ry="10" fill="#1F5FA8" />
      <ellipse cx="50" cy="85" rx="20" ry="4" fill="#fff" />
      <circle cx="10" cy="90" r="13" fill="#2E7D32" />
      <circle cx="93" cy="92" r="13" fill="#2E7D32" />
    </>
  ),
};

export function PlacePicture({ picture, className }: { picture: Place['picture']; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      {SCENES[picture]}
    </svg>
  );
}
