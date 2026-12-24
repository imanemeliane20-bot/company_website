
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const STORAGE_KEY = "approach-cookie-consent";
const CONSENT_EVENT = "approach-consent-updated";

// Replace this with your actual Google Analytics Measurement ID.
const MEASUREMENT_ID = "G-0Y6HZP9GPK";

declare global {
  interface Window {
    dataLayer: unknown[]; 
    gtag: (...args: unknown[]) => void;
  }
}

const GoogleAnalytics = () => {
  const location = useLocation();
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  // Read saved consent and listen for changes.
  useEffect(() => {
    const readConsent = () => {
      const savedConsent = localStorage.getItem(STORAGE_KEY);

      if (!savedConsent) {
        setAnalyticsEnabled(false);
        return;
      }

      try {
        const parsed = JSON.parse(savedConsent);
        setAnalyticsEnabled(parsed.analytics === true);
      } catch {
        setAnalyticsEnabled(false);
      }
    };

    readConsent();

    const handleConsentUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{
        analytics: boolean;
      }>;

      setAnalyticsEnabled(
        customEvent.detail?.analytics === true
      );
    };

    window.addEventListener(CONSENT_EVENT, handleConsentUpdate);

    return () => {
      window.removeEventListener(CONSENT_EVENT, handleConsentUpdate);
    };
  }, []);

  // Initialize Google Analytics only after consent.
  useEffect(() => {
    if (!analyticsEnabled) {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          analytics_storage: "denied",
        });
      }

      return;
    }

    if (typeof window.gtag !== "function") {
      window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
        window.dataLayer.push(arguments);
        };

      window.gtag("js", new Date());

      window.gtag("config", MEASUREMENT_ID, {
        send_page_view: false,
      });
      
      const script = document.createElement("script");

      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;

      document.head.appendChild(script);
    } else {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }
  }, [analyticsEnabled]);

  // Track React Router navigation.
  useEffect(() => {
    if (!analyticsEnabled || typeof window.gtag !== "function") {
      return;
    }

    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: window.location.href,
      page_path: location.pathname + location.search,
    });
  }, [analyticsEnabled, location.pathname, location.search]);

  return null;
};

export default GoogleAnalytics;
