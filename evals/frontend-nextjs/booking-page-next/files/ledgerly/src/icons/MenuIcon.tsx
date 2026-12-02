type Props = {
  size?: number;
  className?: string;
};

// Chrome icon (works with any icon set chosen for content). One SVG per file, currentColor.
const MenuIcon = ({ size = 18, className }: Props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export default MenuIcon;
