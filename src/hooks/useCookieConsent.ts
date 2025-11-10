import { useState, useEffect } from "react";

export const useCookieConsent = () => {
  const [hasConsent, setHasConsent] = useState<boolean | null>(null);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    setHasConsent(consent === "accepted");
  }, []);

  const grantConsent = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setHasConsent(true);
  };

  const revokeConsent = () => {
    localStorage.removeItem("festival-auto-pan");
    localStorage.removeItem("festival-radius-filter");
    localStorage.setItem("cookie-consent", "declined");
    setHasConsent(false);
  };

  const resetConsent = () => {
    localStorage.removeItem("cookie-consent");
    localStorage.removeItem("festival-auto-pan");
    localStorage.removeItem("festival-radius-filter");
    setHasConsent(null);
  };

  return {
    hasConsent,
    grantConsent,
    revokeConsent,
    resetConsent,
  };
};
