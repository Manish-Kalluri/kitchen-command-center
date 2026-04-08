import type { AnalyticsEventName } from "./types";

type EventPayload = Record<string, number | string | boolean>;

export const trackEvent = (name: AnalyticsEventName, payload: EventPayload = {}) => {
  const event = {
    name,
    payload,
    timestamp: new Date().toISOString(),
  };
  // Placeholder sink for dashboard ingestion.
  console.info("analytics_event", event);
};
