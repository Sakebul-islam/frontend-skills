type Props = {
  width?: number;
  height?: number;
  className?: string;
};

// House rule: one SVG per file in src/icons, currentColor, aria-hidden when decorative.
const ArrowRight = ({ width = 16, height = 16, className }: Props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.175 13H4V11H16.175L10.575 5.4L12 4L20 12L12 20L10.575 18.6L16.175 13Z" fill="currentColor" />
  </svg>
);

export default ArrowRight;
