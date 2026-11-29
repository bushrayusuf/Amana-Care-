interface TornEdgeProps {
  /** Hex or CSS color matching the section the torn edge transitions into. */
  fill: string;
  /** 'top' sits at the bottom of a section pointing upward into the next; 'bottom' hangs downward. */
  direction?: 'top' | 'bottom';
  className?: string;
}

/**
 * Reusable deterministic torn-paper edge divider.
 * Uses a fixed SVG path with 1px overlap and full-width scaling to avoid gaps or overflow.
 */
export function TornEdge({
  fill,
  direction = 'top',
  className = '',
}: TornEdgeProps) {
  const isFlipped = direction === 'bottom';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden leading-none ${
        direction === 'top' ? '-mt-px' : '-mb-px'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className={`block h-6 w-full sm:h-8 md:h-10 ${isFlipped ? 'rotate-180' : ''}`}
      >
        <path
          fill={fill}
          d="M0,26 L36,18 L72,29 L114,15 L154,27 L196,19 L238,31 L282,16 L326,28 L370,14 L414,25 L460,18 L504,30 L548,15 L592,26 L638,19 L684,32 L728,17 L774,27 L820,14 L866,29 L912,18 L958,28 L1004,16 L1048,29 L1094,17 L1140,26 L1186,15 L1232,28 L1278,19 L1322,30 L1368,16 L1406,25 L1440,20 L1440,44 L0,44 Z"
        />
      </svg>
    </div>
  );
}
