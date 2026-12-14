import { useState, useEffect } from "react";
import { supabase } from "../supabase";
import { ChevronDown, LogOut, X } from "lucide-react";
import type { Household } from "../types";

interface GroupInfoProps {
  gruppo: Household;
  onClose: () => void;
  onLeave: (() => void) | null;
}

function GroupInfo({ gruppo, onClose, onLeave }: GroupInfoProps) {
  const [membri, setMembri] = useState<string[]>([]);
  const [mostraMembri, setMostraMembri] = useState<boolean>(false);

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
    <div className="mx-auto my-4 w-[calc(100%-2rem)] max-w-sm rounded-xl border border-gray-600 bg-gray-800 p-4 text-sm text-white flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">{gruppo.nome}</h2>
        <button
          type="button"
          aria-label="Torna alla lista personale"
          title="Torna alla lista personale"
          onClick={onClose}
          className="cursor-pointer p-1 hover:text-blue-300"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wide text-gray-400">
          Codice d'invito
        </span>
        <span className="w-fit rounded-md bg-gray-700 px-2 py-1 font-mono tracking-widest">
          {gruppo.invite_code}
        </span>
      </div>

      <div className="flex flex-col gap-2 border-t border-gray-600 pt-4">
        <button
          type="button"
          onClick={() => setMostraMembri(!mostraMembri)}
          className="flex w-full cursor-pointer items-center justify-between py-2 text-xs uppercase tracking-wide text-gray-400 hover:text-white"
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
              <li key={nome} className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-300 text-xs text-black">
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
          onClick={() => {
            if (window.confirm(`Vuoi uscire dal gruppo "${gruppo.nome}"?`)) {
              onLeave();
            }
          }}
          className="flex w-fit cursor-pointer items-center gap-2 border-t border-gray-600 pt-4 text-red-400 hover:text-red-300"
        >
          <LogOut size={15} />
          Esci dal gruppo
        </button>
      )}
    </div>
  );
}
export default GroupInfo;
