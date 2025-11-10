export const STORAGE_KEYS = {
    AUTO_PAN: "festival-auto-pan",
    RADIUS_FILTER: "festival-radius-filter",
};

export const clearAllPreferences = () => {
    localStorage.removeItem("festival-auto-pan");
    localStorage.removeItem("festival-radius-filter");
};

export const hasUserConsent = (): boolean => {
    return localStorage.getItem("cookie-consent") === "accepted";
};