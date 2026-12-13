import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import welcomeVideo from "@/assets/events/nium-welcome-december.mp4.asset.json";

export function WelcomeVideo({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-foreground/90" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[111] w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 -translate-y-1/2 outline-hidden"
        >
          <Dialog.Title className="sr-only">NIUM welcome video</Dialog.Title>
          <Dialog.Close
            aria-label="Close welcome video"
            className="absolute -top-14 right-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-background text-foreground shadow-lg focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X size={28} strokeWidth={2.5} />
          </Dialog.Close>
          {open && (
            <video
              aria-label="NIUM opening video"
              src={welcomeVideo.url}
              autoPlay
              muted
              controls
              playsInline
              preload="auto"
              className="aspect-video max-h-[calc(100dvh-9rem)] w-full rounded-lg bg-foreground object-contain"
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}