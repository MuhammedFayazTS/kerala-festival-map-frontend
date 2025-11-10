import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Cookie } from "lucide-react";

interface CookieConsentBarProps {
    onAccept?: () => void;
    onDecline?: () => void;
}

const CookieConsentBar = ({ onAccept, onDecline }: CookieConsentBarProps) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem("cookie-consent");
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookie-consent", "accepted");
        setIsVisible(false);
        onAccept?.();
    };

    const handleDecline = () => {
        localStorage.setItem("cookie-consent", "declined");
        setIsVisible(false);
        onDecline?.();
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 right-4 z-[100] w-full max-w-md p-4 sm:p-0 animate-in slide-in-from-bottom-5 duration-500">
            <Card className="p-4 sm:p-6 shadow-lg border-2">
                <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                            <Cookie className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1.5">
                            <h3 className="font-semibold text-base">Cookie Preferences</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                We use cookies to store your map preferences (auto-pan settings and location radius filter) 
                                to enhance your experience.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row gap-2">
                        <Button
                            variant="outline"
                            onClick={handleDecline}
                            className="w-full sm:flex-1"
                            size="sm"
                        >
                            Decline
                        </Button>
                        <Button
                            onClick={handleAccept}
                            className="w-full sm:flex-1"
                            size="sm"
                        >
                            Accept
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default CookieConsentBar;