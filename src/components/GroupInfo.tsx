import { useState, useEffect } from "react";
import { supabase } from "../supabase";
import { ChevronDown, LogOut, Trash2, X } from "lucide-react";
import type { Household } from "../types";
import ConfirmDialog from "./ConfirmDialog";

interface GroupInfoProps {
  gruppo: Household;
  onClose: () => void;
  onLeave: (() => void) | null;
  onDelete: (() => void) | null;
}

function GroupInfo({ gruppo, onClose, onLeave, onDelete }: GroupInfoProps) {
  const [membri, setMembri] = useState<string[]>([]);
  const [mostraMembri, setMostraMembri] = useState<boolean>(false);
  const [chiedi, setChiedi] = useState<boolean>(false);

  useEffect(() => {
    supabase
      .from("household_members")
      .select("profiles(nome)")
      .eq("household_id", gruppo.id)
      .then(({ data }) => {
        if (data) {
          setMembri(
            data.map(
              (riga) => (riga.profiles as unknown as { nome: string }).nome,
            ),
          );
        }
      });
  }, [gruppo.id]);

  return (
    <div className="mb-5 flex flex-col gap-4 rounded-2xl bg-ios-elevated p-4 text-sm text-white">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold">{gruppo.nome}</h2>
        <button
          type="button"
          aria-label="Torna alla lista personale"
          title="Torna alla lista personale"
          onClick={onClose}
          className="-m-2 flex h-11 w-11 items-center justify-center rounded-full text-ios-label2 transition active:scale-90"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-ios-label2">
          Codice d'invito
        </span>
        <span className="w-fit rounded-lg bg-ios-secondary px-3 py-1.5 font-mono text-base tracking-widest">
          {gruppo.invite_code}
        </span>
      </div>

      <div className="flex flex-col gap-2 border-t border-ios-separator pt-2">
        <button
          type="button"
          onClick={() => setMostraMembri(!mostraMembri)}
          className="flex min-h-11 w-full items-center justify-between text-xs font-semibold uppercase tracking-wider text-ios-label2"
        >
          <span>Membri ({membri.length})</span>
          <ChevronDown
            size={15}
            className={mostraMembri ? "rotate-180" : ""}
          />
        </button>
        {mostraMembri && (
          <ul className="flex max-h-40 flex-col gap-1 overflow-y-auto">
            {membri.map((nome) => (
              <li key={nome} className="flex items-center gap-2.5 py-0.5 text-base">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ios-blue text-xs font-bold text-white">
                  {nome.charAt(0).toUpperCase()}
                </span>
                {nome}
              </li>
            ))}
          </ul>
        )}
      </div>

      {onLeave && (
        <button
          type="button"
          onClick={() => setChiedi(true)}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-[14px] bg-ios-red/15 font-semibold text-ios-red transition active:scale-[0.97] active:bg-ios-red active:text-white"
        >
          <LogOut size={15} />
          Esci dal gruppo
        </button>
      )}

      {onDelete && (
        <button
          type="button"
          onClick={() => setChiedi(true)}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-[14px] bg-ios-red/15 font-semibold text-ios-red transition active:scale-[0.97] active:bg-ios-red active:text-white"
        >
          <Trash2 size={15} />
          Elimina gruppo
        </button>
      )}

      {chiedi && onDelete && (
        <ConfirmDialog
          titolo={`Eliminare "${gruppo.nome}"?`}
          testo="La lista sparirà per tutti i membri. Non si può annullare."
          conferma="Elimina"
          onConferma={() => {
            setChiedi(false);
            onDelete();
          }}
          onAnnulla={() => setChiedi(false)}
        />
      )}
      {chiedi && onLeave && (
        <ConfirmDialog
          titolo={`Uscire da "${gruppo.nome}"?`}
          testo="Per rientrare ti servirà il codice d'invito."
          conferma="Esci"
          onConferma={() => {
            setChiedi(false);
            onLeave();
          }}
          onAnnulla={() => setChiedi(false)}
        />
      )}
    </div>
  );
}
export default GroupInfo;
