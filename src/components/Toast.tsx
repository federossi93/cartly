import { CircleAlert } from "lucide-react";

interface ToastProps {
  messaggio: string;
  onClose: () => void;
}

// avviso di errore in alto: role="alert" lo fa leggere subito agli screen reader
function Toast({ messaggio, onClose }: ToastProps) {
  return (
    <div
      role="alert"
      onClick={onClose}
      className="fixed left-1/2 top-[calc(env(safe-area-inset-top)+16px)] z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 cursor-pointer items-center gap-2.5 rounded-[14px] border border-ios-separator bg-ios-secondary/95 px-4 py-3 text-[0.95rem] font-semibold shadow-2xl"
    >
      <CircleAlert size={20} className="shrink-0 text-ios-red" />
      <span>{messaggio}</span>
    </div>
  );
}

export default Toast;
