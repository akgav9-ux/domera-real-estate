import { CheckCircle2 } from "lucide-react";

export default function Toast({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="animate-toast-in fixed bottom-20 left-1/2 z-50 flex w-[min(92vw,440px)] -translate-x-1/2 items-center gap-3 rounded-2xl border border-emerald-400/30 bg-ink-800/95 px-4 py-3 text-white shadow-2xl backdrop-blur-xl lg:bottom-6"
    >
      <CheckCircle2 size={22} className="shrink-0 text-emerald-400" />
      <p className="text-[12.5px] font-semibold leading-snug text-white/95">{message}</p>
    </div>
  );
}
