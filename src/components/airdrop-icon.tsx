import type { SVGProps } from 'react'

/** Concentric-rings "wireless share" glyph used for the AirDrop action. */
export function AirDropIcon({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M7.76 16.24a6 6 0 1 1 8.48 0" />
      <path d="M4.93 19.07a10 10 0 1 1 14.14 0" />
      <path d="M12 13 8.5 21h7Z" fill="currentColor" />
    </svg>
  )
}
