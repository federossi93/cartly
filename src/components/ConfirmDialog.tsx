import { useEffect, useRef } from "react";

interface ConfirmDialogProps {
  titolo: string;
  testo: string;
  conferma: string;
  onConferma: () => void;
  onAnnulla: () => void;
}

function ConfirmDialog({ titolo, testo, conferma, onConferma, onAnnulla }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const bottone = "min-h-11 flex-1 text-base transition active:bg-ios-secondary";

  return (
    <dialog
      ref={ref}
      onClose={onAnnulla}
      aria-labelledby="titolo-conferma"
      className="m-auto w-[min(17rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl bg-ios-elevated p-0 text-center text-white shadow-2xl backdrop:bg-black/60"
    >
      <div className="px-4 py-5">
        <h3 id="titolo-conferma" className="break-words text-[17px] font-semibold">
          {titolo}
        </h3>
        <p className="mt-1.5 text-sm text-ios-label2">{testo}</p>
      </div>
      <div className="flex divide-x divide-ios-separator border-t border-ios-separator">
        <button type="button" autoFocus onClick={onAnnulla} className={`${bottone} text-ios-blue`}>
          Annulla
        </button>
        <button type="button" onClick={onConferma} className={`${bottone} font-semibold text-ios-red`}>
          {conferma}
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
