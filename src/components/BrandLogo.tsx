export function BrandLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ScripBrief Logo"
      className="shrink-0"
    >
      <rect width="40" height="40" rx="10" fill="#134E4A" />
      <path
        d="M11 10.5C11 9.67157 11.6716 9 12.5 9H23.5L29 14.5V29.5C29 30.3284 28.3284 31 27.5 31H12.5C11.6716 31 11 30.3284 11 29.5V10.5Z"
        fill="#FAF8F5"
      />
      <path d="M23 9V14.5H28.5" fill="#CCFBF1" />
      <path
        d="M14.5 24.5L18.2 20.8L21 22.8L25.5 17.5"
        stroke="#0D9488"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="17.5" r="1.7" fill="#134E4A" />
      <path d="M14.5 27.2H25.5" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
