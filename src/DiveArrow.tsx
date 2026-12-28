interface DiveArrowProps {
  className: string | undefined;
}

// Hops up and plunges down, like a dive off the board. Paints with currentColor so it
// matches the button's text and follows the theme.
export default function DiveArrow({ className }: DiveArrowProps) {
  return (
    <svg className={className} viewBox="0 0 30 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M2.5 12.5C7 1.5 21 -1 22 20.5M15.5 15L22 21L27.5 14.5"
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
