"use client";

import posthog from "posthog-js";
import { useEffect, useRef } from "react";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const initted = useRef(false);

  useEffect(() => {
    if (initted.current) return;
    initted.current = true;
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: "https://eu.i.posthog.com",
      person_profiles: "identified_only",
      capture_pageview: false,
      capture_pageleave: false,
    });
  }, []);

  return <>{children}</>;
}
