import { contactLink } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./whatsapp-icon";

export const WhatsAppButton = () => (
  <a
    href={contactLink}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Écrire au vendeur sur WhatsApp (nouvel onglet)"
    className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center gap-2.5 rounded-full bg-lime font-semibold text-ink shadow-[0_12px_32px_-8px_rgb(0_0_0/0.75)] transition-[background-color,transform] duration-200 ease-out-quint hover:bg-lime-bright active:scale-95 sm:right-6 sm:bottom-6 2xl:w-auto 2xl:px-6"
  >
    <WhatsAppIcon className="size-6.5 2xl:size-5" />
    <span aria-hidden="true" className="hidden 2xl:inline">
      WhatsApp
    </span>
  </a>
);
