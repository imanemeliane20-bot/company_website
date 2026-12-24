
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

type ConsentPreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  consentDate: string;
};

const STORAGE_KEY = "approach-cookie-consent";
const OPEN_SETTINGS_EVENT = "approach-open-cookie-settings";

const defaultPreferences: ConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  consentDate: "",
};

const CookieConsent = () => {
  const [preferences, setPreferences] =
    useState<ConsentPreferences>(defaultPreferences);

  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem(STORAGE_KEY);

    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent);

        setPreferences({
          necessary: true,
          analytics: parsed.analytics === true,
          marketing: parsed.marketing === true,
          consentDate: parsed.consentDate || "",
        });
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        setIsVisible(true);
      }
    } else {
      setIsVisible(true);
    }

    const openSettings = () => {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        try {
          const parsed = JSON.parse(saved);

          setPreferences({
            necessary: true,
            analytics: parsed.analytics === true,
            marketing: parsed.marketing === true,
            consentDate: parsed.consentDate || "",
          });
        } catch {
          setPreferences(defaultPreferences);
        }
      }

      setShowPreferences(true);
      setIsVisible(true);
    };

    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);

    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
    };
  }, []);

  const saveConsent = (analytics: boolean, marketing: boolean) => {
    const consent: ConsentPreferences = {
      necessary: true,
      analytics,
      marketing,
      consentDate: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));

    setPreferences(consent);
    setIsVisible(false);
    setShowPreferences(false);

    // Notify the rest of the application about the updated consent.
    window.dispatchEvent(
      new CustomEvent("approach-consent-updated", {
        detail: consent,
      })
    );
  };

  const acceptAll = () => {
    saveConsent(true, true);
  };

  const declineOptional = () => {
    saveConsent(false, false);
  };

  const openPreferences = () => {
    setShowPreferences(true);
  };

  if (!isVisible) return null;

  return (
   <div className="fixed bottom-4 left-4 z-100 w-[calc(110%)] max-w-110 sm:bottom-6 sm:left-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-title"
      className="relative w-full overflow-y-auto rounded-3xl border border-dark/10 bg-white p-6 text-dark shadow-2xl sm:p-5"
      >
        {!showPreferences ? (
          <div className="max-h-[50vh]">
            <p className="mb-2 max-w-xl font-Nunito leading-7 text-dark/75 lg:text-[16px]">
              With your consent, we use optional cookies and similar
              technologies to understand how visitors use our website
              and improve our services.
                <Link
              to="/privacy-policy"
              onClick={() => setIsVisible(false)}
              className="ml-2 font-Kalam text-sm font-semibold text-accent underline underline-offset-1 transition-colors hover:text-accent/90"
            >
              Learn more
            </Link>
            </p>

          

            <div className="grid grid-cols-2 gap-3 lg:gap-2">
              <button
                type="button"
                onClick={declineOptional}
                className="rounded-full border cursor-pointer px-1 py-2 border-dark/20  font-Nunito text-base font-bold transition-colors hover:border-accent hover:text-accent lg:text-md"
              >
                Decline
              </button>

              <button
                type="button"
                onClick={acceptAll}
                className="rounded-full bg-accent cursor-pointer  px-1 py-2 font-Nunito text-base font-bold text-white transition-colors hover:bg-accent/85 sm:text-lg"
              >
                Accept
              </button>
            </div>

            <button
              type="button"
              onClick={openPreferences}
              className="w-full text-center cursor-pointer font-Kalam text-sm text-dark/60 underline underline-offset-1 transition-colors hover:text-dark"
            >
              Customize preferences
            </button>
          </div>
        ) : (
          <div className="max-h-[80vh]">
            <h2
              id="cookie-title"
              className="mb-3 pr-8 font-Nunito text-2xl font-bold sm:text-3xl"
            >
              Cookie preferences
            </h2>

            <p className="mb-7 font-Serif text-base leading-7 text-dark/70">
              Choose which optional cookies you allow. You can change
              these preferences at any time.
            </p>

            <div className="space-y-4">
              {/* Necessary */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 p-4">
                <div>
                  <h3 className="font-Nunito font-bold">Necessary cookies</h3>
                  <p className="mt-1 text-sm leading-5 text-dark/55">
                    Required for the website to function properly.
                  </p>
                </div>

                <span className="shrink-0 text-sm font-semibold text-accent">
                  Always active
                </span>
              </div>

              {/* Analytics */}
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 p-4">
                <div>
                  <h3 className="font-Nunito font-bold">Analytics cookies</h3>
                  <p className="mt-1 text-sm leading-5 text-dark/55">
                    Help us understand how visitors use our website.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) =>
                    setPreferences((prev) => ({
                      ...prev,
                      analytics: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 shrink-0 cursor-pointer accent-accent"
                />
              </label>

              {/* Marketing */}
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 p-4">
                <div>
                  <h3 className="font-Nunito font-bold">Marketing cookies</h3>
                  <p className="mt-1 text-sm leading-5 text-dark/55">
                    Used to measure advertising and marketing campaigns.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) =>
                    setPreferences((prev) => ({
                      ...prev,
                      marketing: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 shrink-0 cursor-pointer accent-accent"
                />
              </label>
            </div>

            <Link
              to="/privacy-policy"
              onClick={() => setIsVisible(false)}
              className="mt-5 inline-block font-Kalam text-sm font-semibold text-accent  underline underline-offset-1 hover:text-accent/90"
            >
              Read our Privacy Policy
            </Link>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={declineOptional}
                className="rounded-full border cursor-pointer border-dark/25 px-4 py-3 font-Nunito text-sm font-bold transition-colors hover:bg-dark/2"
              >
                Reject optional
              </button>

              <button
                type="button"
                onClick={() =>
                  saveConsent(
                    preferences.analytics,
                    preferences.marketing
                  )
                }
                className="rounded-full bg-accent px-4 py-3 font-Nunito text-sm font-bold text-white cursor-pointer transition-colors hover:bg-accent/90"
              >
                Save preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;
