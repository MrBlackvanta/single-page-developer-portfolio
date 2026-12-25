export default function ErrorIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="11.5" fill="none" stroke="currentColor" />
      <rect x="11" y="6" width="2" height="9" rx="1" />
      <rect x="11" y="17" width="2" height="2" rx="1" />
    </svg>
  );
}
