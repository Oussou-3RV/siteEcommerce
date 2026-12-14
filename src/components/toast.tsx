import { Check } from "lucide-react";

export type ToastMessage = { id: number; productName: string };

type ToastProps = { message: ToastMessage | null; onOpenCart: () => void };

export const Toast = ({ message, onOpenCart }: ToastProps) => (
  <div
    role="status"
    className="pointer-events-none fixed right-20 bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 flex sm:right-auto sm:left-6 sm:bottom-6"
  >
    {message && (
      <div
        key={message.id}
        className="pointer-events-auto flex min-h-13 items-center gap-3 rounded-2xl border border-line-strong bg-raised py-1.5 pr-2 pl-4 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.7)] transition-[transform,opacity] duration-300 ease-out-quint starting:translate-y-3 starting:opacity-0"
      >
        <Check aria-hidden="true" className="size-5 shrink-0 text-lime" strokeWidth={2.5} />
        <p className="text-sm leading-tight">
          <span className="font-semibold">{message.productName}</span> ajouté
        </p>
        <button
          type="button"
          onClick={onOpenCart}
          className="min-h-11 shrink-0 rounded-xl px-3 text-sm font-semibold text-lime transition-colors hover:bg-moss"
        >
          Voir<span className="max-sm:sr-only"> le panier</span>
        </button>
      </div>
    )}
  </div>
);
