interface TeaCupLogoProps {
  className?: string;
}

export function TeaCupLogo({ className = 'w-9 h-9' }: TeaCupLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#4B2415" />
      <path
        d="M17.5 11.5C17.5 9.5 19.5 8.5 19 6.5"
        stroke="#E5A13A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24 10.5C24 8.5 26 7.5 25.5 5.5"
        stroke="#E5A13A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M30.5 11.5C30.5 9.5 32.5 8.5 32 6.5"
        stroke="#E5A13A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 17H34L31.4 35.5C31.1 37.2 29.7 38.5 28 38.5H20C18.3 38.5 16.9 37.2 16.6 35.5L14 17Z"
        fill="#FFF4E5"
        stroke="#E5A13A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 23.5H32.2L30.8 34.4C30.6 35.8 29.4 36.8 28 36.8H20C18.6 36.8 17.4 35.8 17.2 34.4L15.8 23.5Z"
        fill="#C97B36"
      />
      <ellipse cx="24" cy="23.5" rx="8.2" ry="1.8" fill="#F2D199" />
      <path
        d="M11.5 40.5H36.5"
        stroke="#E5A13A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
