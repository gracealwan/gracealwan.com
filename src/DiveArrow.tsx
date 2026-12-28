interface DiveArrowProps {
  className: string | undefined;
}

// The "Let's dive in" arrow: a doodled loop-de-loop. Paints with currentColor so it matches
// the button's text and follows the theme.
export default function DiveArrow({ className }: DiveArrowProps) {
  return (
    <svg className={className} viewBox="0 0 38 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M2 17C11 21 22 18 21.5 9.5C21 2 12 2.5 12.5 10C13 18 24 18.5 34.5 13M28 7L35 12.5L30.5 20"
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
