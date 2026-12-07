"use client";

import type { HTMLAttributes, PointerEvent, ReactNode } from "react";
import { useRef } from "react";

interface SpotlightSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Updates `--mx` and `--my` CSS custom properties on pointer move
 * to drive the radial surface and border spotlight in `globals.css`.
 */
export function SpotlightSurface({
  children,
  className = "",
  innerClassName = "",
  onPointerMove,
  ...rest
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      ref.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight-surface ${className}`}
      {...rest}
    >
      <div className={`relative z-10 h-full ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
