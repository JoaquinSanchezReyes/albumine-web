/** Los cerros del ícono, a todo el ancho. */
export function Hills({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden className={`block w-full overflow-visible ${className}`}>
      <path d="M0 230L250 150L520 250L760 110L960 220L1180 30L1440 200V320H0Z" fill="#1F8F78" />
      <path d="M0 280L150 215L420 295L640 200L900 300L1120 180L1440 280V320H0Z" fill="#0B4F42" />
    </svg>
  );
}
