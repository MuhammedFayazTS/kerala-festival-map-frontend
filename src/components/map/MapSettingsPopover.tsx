import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Settings } from "lucide-react";
import { useFestivalContext } from "@/hooks/useFestivalContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const RADIUS_OPTIONS = [10, 25, 50, 100, 150, 200];

const MapSettingsPopover = () => {
    const { autoPanEnabled, setAutoPanEnabled, radiusFilter, setRadiusFilter } = useFestivalContext();

    const handleRadiusChange = (value: string) => {
        if (value === "off") {
            setRadiusFilter(null);
        } else {
            setRadiusFilter(Number(value));
        }
    };

    return (
        <div className="absolute top-5 right-5 z-50">
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full shadow-md"
                        aria-label="Map settings"
                    >
                        <Settings className="w-5 h-5" />
                    </Button>
                </PopoverTrigger>

                <PopoverContent className="w-64 p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="auto-pan" className="text-sm font-medium">
                            Auto Pan
                        </Label>
                        <Switch
                            id="auto-pan"
                            checked={autoPanEnabled}
                            onCheckedChange={setAutoPanEnabled}
                        />
                    </div>

                    <div className="space-y-2 pt-2 border-t">
                        <Label htmlFor="radius-filter" className="text-sm font-medium">
                            Location Radius
                        </Label>
                        <Select
                            value={radiusFilter?.toString() || "off"}
                            onValueChange={handleRadiusChange}
                        >
                            <SelectTrigger id="radius-filter" className="w-full">
                                <SelectValue placeholder="Select radius" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="off">Off</SelectItem>
                                {RADIUS_OPTIONS.map((radius) => (
                                    <SelectItem key={radius} value={radius.toString()}>
                                        {radius} km
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
};

export default MapSettingsPopover;