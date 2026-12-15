export default function BrandLogo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#087F8C" />
      <path
        d="M12 24.5C14.5 19.5 18.5 14 23.5 14C26.5 14 28.5 16 28.5 18.5C28.5 22 24.5 25.5 19 26.5"
        stroke="#DDF4EF"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
      <circle cx="24" cy="11.5" r="2.5" fill="#72B7A3" />
      <path d="M11 28.5H29" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}
