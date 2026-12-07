import type { SVGProps } from "react";

export function GmailLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="#4285F4"
        d="M2.5 6.8v10.4c0 1 .8 1.8 1.8 1.8H6.5V10.6L2.5 6.8Z"
      />
      <path
        fill="#34A853"
        d="M17.5 19h2.2c1 0 1.8-.8 1.8-1.8V6.8l-4 3.8V19Z"
      />
      <path
        fill="#FBBC05"
        d="M17.5 6.6v4l4-3.8V6.2c0-1.5-1.7-2.3-2.9-1.4L17.5 6.6Z"
      />
      <path
        fill="#EA4335"
        d="M6.5 10.6V6.6l5.5 4.2 5.5-4.2v4L12 14.8l-5.5-4.2Z"
      />
      <path
        fill="#C5221F"
        d="M2.5 6.2v.6l4 3.8v-4L5.4 4.8C4.2 3.9 2.5 4.7 2.5 6.2Z"
      />
    </svg>
  );
}

export function LinkedInLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="4" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M8.1 10.2H5.8v7.6h2.3v-7.6ZM6.95 6.4a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7Zm4.95 3.8H9.7v7.6H12v-4c0-1.06.2-2.08 1.51-2.08 1.29 0 1.31 1.21 1.31 2.15v3.93h2.3v-4.32c0-2.12-.46-3.75-2.94-3.75-1.19 0-1.99.65-2.32 1.27h-.03V10.2Z"
      />
    </svg>
  );
}

export function GitHubLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
    </svg>
  );
}

export function LocationPinLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="#EA4335"
        d="M12 2.5c-3.87 0-7 3.13-7 7 0 5.25 7 12 7 12s7-6.75 7-12c0-3.87-3.13-7-7-7Z"
      />
      <circle cx="12" cy="9.5" r="2.75" fill="#FFFFFF" />
    </svg>
  );
}
