import type { SVGProps } from "react";

export type TechStackIconName =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "redux"
  | "supabase"
  | "postgresql"
  | "html5"
  | "css3"
  | "vite"
  | "github"
  | "git"
  | "restapi"
  | "pwa";

interface TechLogoProps extends SVGProps<SVGSVGElement> {
  name: TechStackIconName;
}

/**
 * Brand-colored SVG marks sized for Tech Stack pills.
 */
export function TechStackLogo({ name, className, ...props }: TechLogoProps) {
  switch (name) {
    case "react":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className={`text-[#087EA4] [[data-theme=dark]_&]:text-[#61DAFB] ${className ?? ""}`}
          {...props}
        >
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={`text-[#000000] [[data-theme=dark]_&]:text-white ${className ?? ""}`}
          {...props}
        >
          <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10 2.042 0 3.94-.613 5.522-1.664L9.79 9.575V16H8.2V7.8h1.94l7.72 10.74A9.96 9.96 0 0 0 22 12c0-5.523-4.477-10-10-10Zm3.95 11.43-1.5-2.08V7.8h1.5v5.63Z" />
        </svg>
      );

    case "typescript":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <rect x="5" y="7" width="14.5" height="12" fill="#ffffff" />
          <path
            fill="#3178C6"
            d="M3 3h18v18H3V3Zm10.71 14.37c.54.34 1.24.51 2.09.51 1.66 0 2.66-.78 2.66-2.08 0-1.08-.61-1.67-2.05-2.25l-.55-.22c-.68-.28-.96-.51-.96-.91 0-.41.35-.71.93-.71.56 0 .97.2 1.32.63l1.04-.97c-.56-.69-1.36-1.03-2.36-1.03-1.5 0-2.51.82-2.51 2.04 0 1.07.61 1.69 1.98 2.24l.56.23c.73.3 1.04.53 1.04.98 0 .48-.43.77-1.13.77-.78 0-1.35-.32-1.78-.9l-1.18 1c.29.46.58.78.9.98Zm-2.5-6.9H7.2v1.34h1.36v5.96h1.63v-5.96h1.36v-1.34h-.34Z"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <rect x="5" y="7" width="14.5" height="12" fill="#18181B" />
          <path
            fill="#F7DF1E"
            d="M3 3h18v18H3V3Zm10.74 12.66c0 1.48.94 2.25 2.41 2.25 1.37 0 2.29-.69 2.29-1.91 0-1.03-.58-1.59-1.85-2.12l-.52-.22c-.62-.26-.88-.47-.88-.85 0-.37.31-.64.81-.64.49 0 .84.19 1.15.58l1.01-.88c-.49-.67-1.22-.99-2.16-.99-1.34 0-2.24.75-2.24 1.88 0 1 .56 1.56 1.77 2.07l.52.22c.68.29.96.52.96.95 0 .45-.38.72-.99.72-.69 0-1.18-.3-1.54-.86l-1.13.8c.19.37.39.67.59.89v.11ZM7.4 15.8c.28 1.24 1.07 2.06 2.34 2.06 1.4 0 2.28-.8 2.28-2.36V10.6h-1.6v4.85c0 .72-.31 1.05-.83 1.05-.5 0-.77-.32-.92-.86l-1.27.16Z"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="#06B6D4"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8Zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12Z" />
        </svg>
      );

    case "redux":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`text-[#764ABC] [[data-theme=dark]_&]:text-[#A78BFA] ${className ?? ""}`}
          {...props}
        >
          <path d="M15.6 17.5a2 2 0 1 0 3.4 0 2 2 0 0 0-3.4 0Z" />
          <path d="M5 17.5a2 2 0 1 0 3.4 0 2 2 0 0 0-3.4 0Z" />
          <path d="M10.3 6.5a2 2 0 1 0 3.4 0 2 2 0 0 0-3.4 0Z" />
          <path d="M14.7 6.7c2.9 1.1 4.6 4.1 4.1 7.3-.2 1.1-.6 2-1.2 2.8" />
          <path d="M15.8 18.8c-2.6 1.9-6.2 1.9-8.8 0-.8-.6-1.5-1.4-1.9-2.2" />
          <path d="M6.4 15.8C5.1 12.8 6 9.1 8.6 7.1c.6-.4 1.2-.8 1.9-1" />
        </svg>
      );

    case "supabase":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <path
            fill="#3ECF8E"
            d="M13.63 21.44c-.52.65-1.57.29-1.58-.54l-.18-12.1h7.39c1.34 0 2.09 1.54 1.25 2.59l-6.88 10.05Z"
          />
          <path
            fill="#249361"
            d="M10.37 2.56c.52-.65 1.57-.29 1.58.54l.07 12.1H4.74c-1.34 0-2.09-1.54-1.25-2.59l6.88-10.05Z"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`text-[#336791] [[data-theme=dark]_&]:text-[#699ECA] ${className ?? ""}`}
          {...props}
        >
          <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
          <path d="M5 5.5v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
          <path d="M5 11.5v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
        </svg>
      );

    case "html5":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <polygon
            points="6.2,6 17.8,6 16.5,18 12,19.4 7.5,18"
            fill="#ffffff"
          />
          <path
            fill="#E34F26"
            d="M4 3h16l-1.46 15.93L12 21l-6.54-2.07L4 3Zm3.2 4.2.48 5.28h6.45l-.22 2.43-1.91.52-1.91-.52-.12-1.35H7.82l.23 2.79L12 17.5l3.95-1.15.53-5.85H9.6l-.17-1.92h7.22l.18-1.98H7.2Z"
          />
        </svg>
      );

    case "css3":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <polygon
            points="6.2,6 17.8,6 16.5,18 12,19.4 7.5,18"
            fill="#ffffff"
          />
          <path
            fill="#1572B6"
            d="M4 3h16l-1.46 15.93L12 21l-6.54-2.07L4 3Zm3.25 4.2.18 1.98h6.86l-.17 1.85H9.4l.18 1.92h4.37l-.26 2.55-1.69.47-1.69-.47-.11-1.22H8.06l.2 2.66L12 18.02l3.74-1.08.77-8.74H7.25Z"
          />
        </svg>
      );

    case "vite":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <defs>
            <linearGradient
              id="vite-shield-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
          </defs>
          <path
            fill="url(#vite-shield-grad)"
            d="m21.38 4.41-8.88 15.86a.57.57 0 0 1-.99 0L2.62 4.41a.57.57 0 0 1 .6-.84l8.78 1.57a.58.58 0 0 0 .2 0l8.58-1.57a.57.57 0 0 1 .6.84Z"
          />
          <path
            fill="#FFDD35"
            d="M15.26 5.33 11.43 6.08a.35.35 0 0 0-.28.32l-.24 4.14a.35.35 0 0 0 .43.36l1.06-.24c.25-.06.48.16.43.41l-.31 1.55c-.05.26.19.49.45.41l.65-.2c.25-.08.49.15.44.41l-.5 2.41c-.08.38.43.59.64.26l4.64-7.21c.15-.24-.04-.55-.32-.49l-1.09.21c-.26.05-.48-.19-.41-.45l.65-2.25c.08-.26-.15-.5-.41-.4Z"
          />
        </svg>
      );

    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={`text-[#181717] [[data-theme=dark]_&]:text-white ${className ?? ""}`}
          {...props}
        >
          <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
        </svg>
      );

    case "git":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
          {...props}
        >
          <path
            fill="#F05032"
            d="M21.62 11.11 12.89 2.38a1.3 1.3 0 0 0-1.84 0L9.24 4.19l2.3 2.3a1.54 1.54 0 0 1 1.95 1.96l2.22 2.22a1.54 1.54 0 1 1-.92.87l-2.07-2.07v5.44a1.54 1.54 0 1 1-1.27-.04V9.34a1.54 1.54 0 0 1-.84-2.02L8.35 5.06l-5.97 5.97a1.3 1.3 0 0 0 0 1.84l8.73 8.73a1.3 1.3 0 0 0 1.84 0l8.67-8.66a1.3 1.3 0 0 0 0-1.83Z"
          />
        </svg>
      );

    case "restapi":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`text-[#ea580c] [[data-theme=dark]_&]:text-[#fb923c] ${className ?? ""}`}
          {...props}
        >
          <path d="M8 7 4 12l4 5" />
          <path d="m16 7 4 5-4 5" />
          <path d="m13.5 6-3 12" />
        </svg>
      );

    case "pwa":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`text-[#ea580c] [[data-theme=dark]_&]:text-[#fb923c] ${className ?? ""}`}
          {...props}
        >
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M12.5 8.5 10 12h3.5L11.5 15.5" />
        </svg>
      );
  }
}
