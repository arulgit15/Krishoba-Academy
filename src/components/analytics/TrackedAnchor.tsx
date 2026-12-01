"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import {
  trackEvent,
  type AnalyticsEventName,
  type AnalyticsEventParams,
} from "@/lib/analytics/events";

interface TrackedAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  eventName: AnalyticsEventName;
  eventParams?: AnalyticsEventParams;
  external?: boolean;
}

export function TrackedAnchor({
  href,
  children,
  eventName,
  eventParams,
  external = false,
  onClick,
  ...props
}: TrackedAnchorProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
