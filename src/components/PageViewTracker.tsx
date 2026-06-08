"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export function PageViewTracker({ eventName }: { eventName: string }) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      posthog.capture(eventName);
    }
  }, [eventName]);

  return null;
}
