const RING_CENTERS = [40, 52, 65, 77, 89];
const DRIFT_PER_RING = 10;

export default function Rings(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="530"
      height="129"
      viewBox="0 0 530 129"
      fill="none"
      stroke="currentColor"
      overflow="visible"
      aria-hidden="true"
      {...props}
    >
      <g opacity="0.25">
        {RING_CENTERS.map((center, index) => (
          <ellipse
            key={center}
            cx="265"
            cy={center}
            rx="264.5"
            ry="39.5"
            className="v-drift"
            style={
              {
                "--drift": `${index * DRIFT_PER_RING}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </g>
    </svg>
  );
}
