// Знакът на Фин: опростена глава на хамелеон в кръг.
// Цветът идва от темата (currentColor), за да „сменя цвета си“ според мисията.

export function FinMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Фин"
    >
      <circle cx="24" cy="24" r="24" fill="currentColor" />
      {/* глава */}
      <path
        d="M9 30c0-8.3 6.7-15 15-15 6.4 0 11.4 3.4 13.6 8.6.4 1-.3 2-1.3 2.1L26 27c-1.4.2-2.4 1.4-2.4 2.8V33c0 1.1-.9 2-2 2H14a5 5 0 0 1-5-5Z"
        fill="#0b0f17"
      />
      {/* гребен */}
      <path d="M15 17.5 17 12l3 4.4L23 11l2.2 4.7" fill="none" stroke="#0b0f17" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      {/* око */}
      <circle cx="27.5" cy="21.5" r="4.6" fill="currentColor" />
      <circle cx="28.6" cy="21.2" r="2" fill="#0b0f17" />
      {/* опашка-спирала, едва загатната */}
      <path d="M12 35.5c-2.4.2-3.8-1.6-3.2-3.4" fill="none" stroke="#0b0f17" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export const topicColor: Record<string, string> = {
  lime: "text-lime",
  violet: "text-violet",
  coral: "text-coral",
  sky: "text-sky",
  amber: "text-amber",
  pink: "text-pink",
};
