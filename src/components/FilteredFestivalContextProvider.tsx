import { useState, useEffect, type ReactNode } from "react";
import { FilteredFestivalContext } from "../context/FilteredFestivalContext";
import type { Festival } from "@/types/festival";
import { STORAGE_KEYS } from "@/lib/cookieConsent";

export const FilteredFestivalContextProvider = ({ children }: { children: ReactNode }) => {
    const [filteredFestivals, setFilteredFestivals] = useState<Festival[]>();
    const [autoPanEnabled, setAutoPanEnabled] = useState(true);
    const [radiusFilter, setRadiusFilter] = useState<number | null>(null);

    const hasConsent = () => {
        return localStorage.getItem("cookie-consent") === "accepted";
    };

    useEffect(() => {
        if (hasConsent()) {
            try {
                const savedAutoPan = localStorage.getItem(STORAGE_KEYS.AUTO_PAN);
                if (savedAutoPan !== null) {
                    setAutoPanEnabled(savedAutoPan === "true");
                }

                const savedRadius = localStorage.getItem(STORAGE_KEYS.RADIUS_FILTER);
                if (savedRadius !== null && savedRadius !== "null") {
                    setRadiusFilter(Number(savedRadius));
                }
            } catch (error) {
                console.error("Error loading preferences:", error);
            }
        }
    }, []);

    useEffect(() => {
        if (hasConsent()) {
            try {
                localStorage.setItem(STORAGE_KEYS.AUTO_PAN, String(autoPanEnabled));
            } catch (error) {
                console.error("Error saving auto-pan preference:", error);
            }
        }
    }, [autoPanEnabled]);

    useEffect(() => {
        if (hasConsent()) {
            try {
                localStorage.setItem(
                    STORAGE_KEYS.RADIUS_FILTER,
                    radiusFilter === null ? "null" : String(radiusFilter)
                );
            } catch (error) {
                console.error("Error saving radius filter:", error);
            }
        }
    }, [radiusFilter]);

    return (
        <FilteredFestivalContext.Provider
            value={{
                filteredFestivals,
                setFilteredFestivals,
                autoPanEnabled,
                setAutoPanEnabled,
                radiusFilter,
                setRadiusFilter,
            }}
        >
            {children}
        </FilteredFestivalContext.Provider>
    );
};