import type { SVGProps } from "react";

export function BrandMark({ className = "h-7 w-7", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M5 7.5h13.25c4.84 0 8.75 3.92 8.75 8.75S23.09 25 18.25 25H5V7.5Z" fill="currentColor" />
      <path d="M11.2 12.3h7.05a3.95 3.95 0 0 1 0 7.9H11.2v-7.9Z" fill="white" />
      <path d="M5 7.5h6.2V25H5V7.5Z" fill="#C8FF27" />
    </svg>
  );
}
