"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, FocusEvent, MouseEvent, TouchEvent } from "react";

type Props = ComponentProps<typeof NextLink>;

/**
 * next/link that prefetches on intent (pointer over, touch start, keyboard focus) instead of whenever the link
 * scrolls into view. With viewport prefetching one page view fetched every linked page's RSC payload in the
 * background (58 requests, ~7.9 MB on /guides), and every CDN miss counted against Vercel's ISR read limit.
 * An explicit prefetch prop is passed through unchanged.
 */
export default function Link({ prefetch, onMouseEnter, onTouchStart, onFocus, ...props }: Props) {
  const router = useRouter();
  if (prefetch !== undefined) {
    return <NextLink prefetch={prefetch} onMouseEnter={onMouseEnter} onTouchStart={onTouchStart} onFocus={onFocus} {...props} />;
  }
  const href = typeof props.href === "string" ? props.href : props.href.pathname ?? "";
  const warm = () => {
    if (href.startsWith("/") && !href.startsWith("//")) router.prefetch(href);
  };
  return (
    <NextLink
      prefetch={false}
      onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => { onMouseEnter?.(e); warm(); }}
      onTouchStart={(e: TouchEvent<HTMLAnchorElement>) => { onTouchStart?.(e); warm(); }}
      onFocus={(e: FocusEvent<HTMLAnchorElement>) => { onFocus?.(e); warm(); }}
      {...props}
    />
  );
}
