/**
 * Flowing white strokes across the warm paper backdrop — the signature of the
 * wild-pill-hero reference, re-used here as a calm current behind the hero.
 * Curves are generated deterministically so server and client markup match.
 */
const CURVES = Array.from({ length: 16 }, (_, i) => {
  const x = -280 + i * 116;
  const width = 1.1 + (i % 4) * 0.85;
  const opacity = 0.5 + (i % 3) * 0.17;
  const d = `M${x} 1010 C ${x + 160} 760, ${x + 40} 520, ${x + 330} 300 S ${x + 520} 40, ${x + 700} -60`;
  return { d, width, opacity, key: i };
});

export function LineField() {
  return (
    <svg viewBox="0 0 1440 960" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <g>
        {CURVES.map((curve) => (
          <path
            key={curve.key}
            d={curve.d}
            strokeWidth={curve.width}
            opacity={curve.opacity}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}
