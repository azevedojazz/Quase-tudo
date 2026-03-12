"use client";

import { useEffect } from "react";

export function DashboardSessionTracker() {
  useEffect(() => {
    const key = "beta-dashboard-session";

    if (sessionStorage.getItem(key)) {
      return;
    }

    sessionStorage.setItem(key, "1");

    void fetch("/api/activation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event: "dashboard_session" }),
    });
  }, []);

  return null;
}
