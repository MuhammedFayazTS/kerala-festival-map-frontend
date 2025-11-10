import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import Map from "@/components/map/Map"
import FestivalList from "@/components/FestivalList"
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchFestivalData } from "@/lib/api";
import { toast } from "sonner";
import { useResponsive } from "@/hooks/useResponsive";
import { FilteredFestivalContextProvider } from "@/components/FilteredFestivalContextProvider";

interface UserLocation {
  latitude: number;
  longitude: number;
}

const Index = () => {
  const [clientLoaded, setClientLoaded] = useState(false);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const { isMobile } = useResponsive();

  useEffect(() => {
    setClientLoaded(true);
    // Call getUserLocation after client is loaded
    getUserLocation();
  }, []);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
        },
        (error) => {
          let errorMessage = "Unable to retrieve your location.";

          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location access denied. Please enable location permissions in your browser.";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information is unavailable.";
              break;
            case error.TIMEOUT:
              errorMessage = "Location request timed out.";
              break;
          }

          toast.error("Location Error", {
            description: errorMessage,
            position: "bottom-center",
            duration: 5000,
            style: {
              '--normal-bg': 'color-mix(in oklab, var(--destructive) 10%, var(--background))',
              '--normal-text': 'var(--destructive)',
              '--normal-border': 'var(--destructive)'
            } as React.CSSProperties
          });

          console.error('Error getting user location:', error);
        }
      );
    } else {
      toast.error("Geolocation Not Supported", {
        description: "Your browser doesn't support geolocation.",
        position: "bottom-center",
        duration: 5000,
        style: {
          '--normal-bg': 'color-mix(in oklab, var(--destructive) 10%, var(--background))',
          '--normal-text': 'var(--destructive)',
          '--normal-border': 'var(--destructive)'
        } as React.CSSProperties
      });

      console.error('Geolocation is not supported by this browser.');
    }
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["festivals"],
    queryFn: fetchFestivalData,
    meta: {
      onError: () => {
        toast.error("Error", {
          description: "Failed to fetch festival data. Please try again later.",
          style: {
            '--normal-bg': 'color-mix(in oklab, var(--destructive) 10%, var(--background))',
            '--normal-text': 'var(--destructive)',
            '--normal-border': 'var(--destructive)'
          } as React.CSSProperties
        });
      },
    },
  });

  if (!clientLoaded) {
    return <div className="h-screen w-screen bg-gradient-to-br from-background to-secondary" />;
  }

  return (
    <FilteredFestivalContextProvider>
      <div className={`h-full w-full relative isolate`}>
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-slate-200 via-gray-300 to-slate-200 dark:from-slate-800 dark:via-gray-800 dark:to-slate-800 -z-10" />

        <div className="absolute inset-0 p-2 sm:p-4 flex flex-col">
          <div className="flex-1 min-h-0 isolate">
            <ResizablePanelGroup direction={isMobile ? "vertical" : "horizontal"}>
              <ResizablePanel defaultSize={isMobile ? 65 : 60}>
                <Map userLocation={userLocation} />
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel
                defaultSize={isMobile ? 35 : 40}
                minSize={isMobile ? 35 : 20}
                maxSize={isMobile ? 80 : 70}
              >
                <FestivalList
                  festivals={data?.festivals || []}
                  isLoading={isLoading}
                  error={error as Error}
                  userLocation={userLocation}
                />
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </div>
      </div>
    </FilteredFestivalContextProvider>
  );
}

export default Index