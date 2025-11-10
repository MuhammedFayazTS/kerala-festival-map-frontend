import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

const InstallPrompt = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const handler = (e: Event) => {
            e.preventDefault()
            setDeferredPrompt(e)
            setVisible(true)
        }

        window.addEventListener("beforeinstallprompt", handler as EventListener)
        return () => window.removeEventListener("beforeinstallprompt", handler as EventListener)
    }, [])

    const handleInstall = async () => {
        if (!deferredPrompt) return
        deferredPrompt.prompt()
        const { outcome } = await deferredPrompt.userChoice
        if (outcome === "accepted") console.log("User accepted the install prompt")
        setVisible(false)
        setDeferredPrompt(null)
    }

    if (!visible) return null

    return (
        <div className="fixed top-0 left-0 w-full z-50 flex justify-center animate-in slide-in-from-top duration-200">
            <div
                className="m-2 flex items-center justify-between gap-3
        bg-gradient-to-r from-background/95 via-background/90 to-background/95
        dark:from-neutral-900/90 dark:via-neutral-800/90 dark:to-neutral-900/90
        backdrop-blur-md border border-border shadow-md rounded-md px-4 py-2
        w-[95%] sm:max-w-md transition-all"
            >
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 text-sm">
                    <span className="font-medium">Install Aaravam</span>
                    <span className="text-muted-foreground hidden sm:inline">
                        Get a faster, offline-ready experience.
                    </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <Button size="sm" variant="secondary" onClick={() => setVisible(false)}>
                        Later
                    </Button>
                    <Button size="sm" onClick={handleInstall}>
                        Install
                    </Button>
                    <button
                        className="p-1 rounded hover:bg-muted transition-colors"
                        aria-label="Close"
                        onClick={() => setVisible(false)}
                    >
                        <X className="h-4 w-4 text-muted-foreground" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default InstallPrompt
