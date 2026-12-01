"use client";

import { useEffect } from "react";
import {
  trackEvent,
  type AnalyticsEventName,
  type AnalyticsEventParams,
} from "@/lib/analytics/events";

interface AnalyticsPageEventProps {
  eventName: AnalyticsEventName;
  params: AnalyticsEventParams;
}

export function AnalyticsPageEvent({
  eventName,
  params,
}: AnalyticsPageEventProps) {
  useEffect(() => {
    trackEvent(eventName, params);
    // Fire once per route view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventName]);

  return null;
}
