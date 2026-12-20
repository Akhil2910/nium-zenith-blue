import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import welcomePoster from "@/assets/events/nium-master-class-december.jpg.asset.json";

export function WelcomePoster({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-foreground/90" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[111] w-[calc(100%-2rem)] max-w-[747px] -translate-x-1/2 -translate-y-1/2 outline-hidden"
        >
          <Dialog.Title className="sr-only">NIUM master class poster</Dialog.Title>
          <Dialog.Close
            aria-label="Close welcome poster"
            className="absolute -top-14 right-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-background text-foreground shadow-lg focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X size={28} strokeWidth={2.5} />
          </Dialog.Close>
          {open && (
            <img
              alt="NIUM Master Class: Re-use of Treated Waste Water, 21 December 2026, 10:30 AM–1:30 PM, Conference Hall, NIUM"
              src={welcomePoster.url}
              width={747}
              height={1056}
              fetchPriority="high"
              className="mx-auto max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-lg object-contain"
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}