import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const STORAGE_KEY = "approach-cookie-consent";
const CONSENT_EVENT = "approach-consent-updated";

const MEASUREMENT_ID = "G-0Y6HZP9GPK";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

/* ---------------------------------- */
/* Remove Google Analytics Cookies    */
/* ---------------------------------- */

const removeGoogleAnalyticsCookies = () => {
  const measurementSuffix =
    MEASUREMENT_ID.replace("G-", "");

  const cookieNames = [
    "_ga",
    "_gid",
    "_gat",
    `_ga_${measurementSuffix}`,
    `_gat_gtag_${measurementSuffix}`,
  ];

  const hostname = window.location.hostname;

  cookieNames.forEach((cookieName) => {
    // Remove host-only cookies.
    document.cookie =
      `${cookieName}=; Max-Age=0; path=/`;

    // Remove cookies stored on the current
    // domain and its parent domains.
    if (hostname !== "localhost") {
      const domainParts = hostname.split(".");

      for (
        let index = 0;
        index < domainParts.length - 1;
        index++
      ) {
        const domain = domainParts
          .slice(index)
          .join(".");

        document.cookie =
          `${cookieName}=; Max-Age=0; path=/; domain=${domain}`;

        document.cookie =
          `${cookieName}=; Max-Age=0; path=/; domain=.${domain}`;
      }
    }
  });
};

/* ---------------------------------- */
/* Disable Google Analytics           */
/* ---------------------------------- */

const disableGoogleAnalytics = () => {
  window[`ga-disable-${MEASUREMENT_ID}`] = true;

  removeGoogleAnalyticsCookies();
};

/* ---------------------------------- */
/* Google Analytics Component         */
/* ---------------------------------- */

const GoogleAnalytics = () => {
  const location = useLocation();

  const [analyticsEnabled, setAnalyticsEnabled] =
    useState(false);

  const lastTrackedPage = useRef<string | null>(null);

  /* ---------------------------------- */
  /* Read and Listen to Cookie Consent  */
  /* ---------------------------------- */

  useEffect(() => {
    const readConsent = () => {
      const savedConsent =
        localStorage.getItem(STORAGE_KEY);

      if (!savedConsent) {
        disableGoogleAnalytics();
        setAnalyticsEnabled(false);
        return;
      }

      try {
        const parsed = JSON.parse(savedConsent);

        const enabled =
          parsed.analytics === true;

        if (enabled) {
          window[`ga-disable-${MEASUREMENT_ID}`] =
            false;
        } else {
          disableGoogleAnalytics();
        }

        setAnalyticsEnabled(enabled);
      } catch {
        disableGoogleAnalytics();
        setAnalyticsEnabled(false);
      }
    };

    readConsent();

    const handleConsentUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{
        analytics: boolean;
      }>;

      const enabled =
        customEvent.detail?.analytics === true;

      if (enabled) {
        window[`ga-disable-${MEASUREMENT_ID}`] =
          false;
      } else {
        // Disable tracking immediately when
        // the visitor withdraws consent.
        disableGoogleAnalytics();
      }

      setAnalyticsEnabled(enabled);
    };

    window.addEventListener(
      CONSENT_EVENT,
      handleConsentUpdate
    );

    return () => {
      window.removeEventListener(
        CONSENT_EVENT,
        handleConsentUpdate
      );
    };
  }, []);

  /* ---------------------------------- */
  /* Initialize Google Analytics        */
  /* ---------------------------------- */

  useEffect(() => {
    if (!analyticsEnabled) {
      return;
    }

    window[`ga-disable-${MEASUREMENT_ID}`] = false;

    if (typeof window.gtag !== "function") {
      window.dataLayer = window.dataLayer || [];

      window.gtag = function () {
        window.dataLayer.push(arguments);
      };

      // Configure consent before initializing
      // the Google Analytics measurement.
      window.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });

      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });

      window.gtag("js", new Date());

      window.gtag("config", MEASUREMENT_ID, {
        send_page_view: false,
      });

      const script = document.createElement("script");

      script.async = true;

      script.src =
        `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;

      document.head.appendChild(script);
    } else {
      // Restore analytics consent if the visitor
      // previously disabled it.
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }
  }, [analyticsEnabled]);

  /* ---------------------------------- */
  /* Track React Router Page Views      */
  /* ---------------------------------- */

  useEffect(() => {
    if (!analyticsEnabled) {
      lastTrackedPage.current = null;
      return;
    }

    if (typeof window.gtag !== "function") {
      return;
    }

    const currentPage =
      location.pathname + location.search;

    const trackingKey =
      location.key + currentPage;

    // Prevent duplicate events during React
    // Strict Mode effect re-execution.
    if (lastTrackedPage.current === trackingKey) {
      return;
    }

    lastTrackedPage.current = trackingKey;

    window.gtag("event", "page_view", {
      send_to: MEASUREMENT_ID,
      page_title: document.title,
      page_location: window.location.href,
      page_path: currentPage,
    });
  }, [
    analyticsEnabled,
    location.key,
    location.pathname,
    location.search,
  ]);

  return null;
};

export default GoogleAnalytics;