import { useRef, useEffect, type FC } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import FestivalMarker from "./FestivalMarker";
import { createRoot } from "react-dom/client";
import MapSettingsPopover from "./MapSettingsPopover";
import MapHeader from "./MapHeader";
import { useFestivalContext } from "@/hooks/useFestivalContext";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface UserLocation {
    latitude: number;
    longitude: number;
}

interface MapComponentProps {
    userLocation: UserLocation | null;
}

const MapComponent: FC<MapComponentProps> = ({ userLocation }) => {
    const mapRef = useRef<mapboxgl.Map | null>(null);
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const { filteredFestivals, autoPanEnabled } = useFestivalContext();
    const markersRef = useRef<Map<number, mapboxgl.Marker>>(new Map());
    const userMarkerRef = useRef<mapboxgl.Marker | null>(null);

    useEffect(() => {
        if (!mapContainerRef.current) return;

        mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;
        mapRef.current = new mapboxgl.Map({
            container: mapContainerRef.current,
            style: "mapbox://styles/mapbox/standard",
            center: [76.2999, 9.9816],
            zoom: 8,
            minZoom: 6,
            maxZoom: 15,
        });

        return () => mapRef.current?.remove();
    }, []);

    useEffect(() => {
        if (!mapRef.current || !userLocation) return;

        if (userMarkerRef.current) {
            userMarkerRef.current.remove();
        }

        const userMarkerEl = document.createElement("div");
        userMarkerEl.className = "user-location-marker";
        userMarkerEl.innerHTML = `
            <div class="relative">
                <div class="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
                <div class="relative w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-lg"></div>
            </div>
        `;
        userMarkerEl.style.width = "16px";
        userMarkerEl.style.height = "16px";

        const marker = new mapboxgl.Marker(userMarkerEl)
            .setLngLat([userLocation.longitude, userLocation.latitude])
            .addTo(mapRef.current);

        userMarkerRef.current = marker;
    }, [userLocation]);

    useEffect(() => {
        if (!mapRef.current) return;

        const focusZoomOnClick = (id: number) => {
            const festival = filteredFestivals?.find((f) => f.id === id);
            if (!festival || !mapRef.current) return;
            mapRef.current.flyTo({
                center: [
                    festival.location.coordinates.longitude,
                    festival.location.coordinates.latitude,
                ],
                zoom: 15,
                essential: true,
            });
        }

        const currentMarkers = markersRef.current;

        currentMarkers.forEach((marker, id) => {
            if (!filteredFestivals?.some((f) => f.id === id)) {
                marker.remove();
                currentMarkers.delete(id);
            }
        });

        filteredFestivals?.forEach((festival) => {
            if (currentMarkers.has(festival.id)) return;

            const markerEl = document.createElement("div");
            markerEl.style.width = "auto";
            markerEl.style.height = "auto";

            createRoot(markerEl).render(<FestivalMarker festival={festival} focusZoomOnClick={focusZoomOnClick} />);

            const marker = new mapboxgl.Marker(markerEl)
                .setLngLat([
                    festival.location.coordinates.longitude,
                    festival.location.coordinates.latitude,
                ])
                .addTo(mapRef.current!);

            currentMarkers.set(festival.id, marker);
        });

        if (autoPanEnabled && filteredFestivals && filteredFestivals.length > 0) {
            const first = filteredFestivals[0];
            mapRef.current.flyTo({
                center: [
                    first.location.coordinates.longitude,
                    first.location.coordinates.latitude,
                ],
                zoom: 10,
                essential: true,
            });
        }
    }, [filteredFestivals, autoPanEnabled]);

    const flyToUserLocation = () => {
        if (!mapRef.current || !userLocation) return;

        mapRef.current.flyTo({
            center: [userLocation.longitude, userLocation.latitude],
            zoom: 12,
            essential: true,
        });
    };

    return (
        <section className="px-2 sm:px-0 py-2 sm:py-0 relative overflow-hidden w-full h-full rounded-xl bg-gray-50 dark:bg-neutral-900">
            <MapHeader />
            <div className="absolute w-full h-full rounded-xl" ref={mapContainerRef} />
            <MapSettingsPopover />

            {userLocation && (
                <Button
                    onClick={flyToUserLocation}
                    size="icon"
                    variant="secondary"
                    className="absolute bottom-4 right-4 h-10 w-10 rounded-full shadow-lg bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700 z-10 border border-gray-200 dark:border-gray-700"
                    title="Go to my location"
                >
                    <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400" />
                </Button>
            )}
        </section>
    );
};

export default MapComponent;