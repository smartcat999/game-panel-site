"use client";

import { useSyncExternalStore } from "react";

export type ClientOS = "windows" | "macos" | "linux";

interface NavigatorUAData {
  platform?: string;
  mobile?: boolean;
}

const emptySubscribe = () => () => {};
let cachedOS: ClientOS | null = null;

export function detectClientOS(): ClientOS {
  if (typeof navigator === "undefined") return "windows";
  if (cachedOS !== null) return cachedOS;

  const uaData = (navigator as Navigator & { userAgentData?: NavigatorUAData }).userAgentData;
  if (uaData?.platform) {
    const p = uaData.platform.toLowerCase();
    if (uaData.mobile || p === "android" || p === "ios") {
      cachedOS = "windows";
      return cachedOS;
    }
    if (p.includes("mac")) {
      cachedOS = "macos";
      return cachedOS;
    }
    if (p.includes("linux")) {
      cachedOS = "linux";
      return cachedOS;
    }
    if (p.includes("win")) {
      cachedOS = "windows";
      return cachedOS;
    }
  }

  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";

  if (/Android|iPhone|iPad|iPod/i.test(ua)) {
    cachedOS = "windows";
    return cachedOS;
  }

  if (/Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(ua)) {
    // iPadOS Safari in desktop mode reports MacIntel with multi-touch points.
    if (/MacIntel/i.test(platform) && navigator.maxTouchPoints > 1) {
      cachedOS = "windows";
      return cachedOS;
    }
    cachedOS = "macos";
    return cachedOS;
  }

  if (/Linux|X11/i.test(platform) || /Linux/i.test(ua)) {
    cachedOS = "linux";
    return cachedOS;
  }

  cachedOS = "windows";
  return cachedOS;
}

function getServerOS(): ClientOS {
  return "windows";
}

/**
 * Hydration-safe client OS detector for prioritizing the matching download CTA.
 * Defaults to "windows" during SSR and switches seamlessly on the client without mismatch.
 */
export function useClientOS(): ClientOS {
  return useSyncExternalStore(emptySubscribe, detectClientOS, getServerOS);
}
