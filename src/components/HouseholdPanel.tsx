import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import {
  ArrowLeftToLine,
  StickyNotePlus,
  Layers,
  Ticket,
  Users,
} from "lucide-react";
import type { Household } from "../types";

interface HouseholdPanelProps {
  onSelectGruppo: (g: Household) => void;
}

function HouseholdPanel({ onSelectGruppo }: HouseholdPanelProps) {
  const [vista, setVista] = useState<"menu" | "crea" | "elenco" | "entra">("menu");
  const [nomeGruppo, setNomeGruppo] = useState<string>("");
  const [errore, setErrore] = useState<string>("");
  const [codice, setCodice] = useState<string>("");
  const [erroreCodice, setErroreCodice] = useState<string>("");
  const [gruppi, setGruppi] = useState<Household[]>([]);

  async function creaGruppo(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrore("");
    const { error } = await supabase.rpc("create_household", {
      household_name: nomeGruppo.trim(),
    });
    if (error) {
      setErrore("* Non è stato possibile creare il gruppo");
      return;
    }
    setNomeGruppo("");
    setVista("elenco");
  }

  async function unisciti(e: React.SyntheticEvent) {
    e.preventDefault();
    setErroreCodice("");
    const { error } = await supabase.rpc("join_household", {
      code: codice.trim(),
    });
    if (error) {
      setErroreCodice("* Codice non valido");
      return;
    }
    setCodice("");
    setVista("elenco");
  }

  useEffect(() => {
    if (vista !== "elenco") return;
    // la policy su households mostra già solo i gruppi di cui sei membro
    supabase
      .from("households")
      .select("id, nome, invite_code, created_by")
      .then(({ data }) => {
        if (data) setGruppi(data);
      });
  }, [vista]);

  return (
    <>
      <div className="w-72 p-4 absolute left-1/2 -translate-x-1/2 mt-12 rounded-xl bg-gray-800 border border-gray-600 shadow-lg z-10 flex flex-col gap-4 items-center text-sm">
        {vista === "menu" && (
          <>
            <button
              className="p-1 border-b-2 border-transparent hover:border-gray-600"
              onClick={() => setVista("crea")}
            >
              <div className="flex items-center gap-2 cursor-pointer">
                <StickyNotePlus size={15} />
                Crea un gruppo
              </div>
            </button>
            <button
              className="p-1 border-b-2 border-transparent hover:border-gray-600"
              onClick={() => setVista("elenco")}
            >
              <div className="flex items-center gap-2 cursor-pointer">
                <Layers size={15} />I tuoi gruppi
              </div>
            </button>
            <button
              className="p-1 border-b-2 border-transparent hover:border-gray-600"
              onClick={() => setVista("entra")}
            >
              <div className="flex items-center gap-2 cursor-pointer">
                <Ticket size={15} />
                Unisciti a un gruppo
              </div>
            </button>
          </>
        )}
        {vista === "crea" && (
          <>
            <form
              onSubmit={creaGruppo}
              className="flex flex-col items-center gap-4"
            >
              <label htmlFor="nomeGruppo" className="text-white">
                Crea nuovo gruppo
              </label>
              <div className="flex justify-center">
                <input
                  className="bg-white rounded-l-md h-7 p-1 pl-5 block w-4/5 text-black"
                  onChange={(e) => setNomeGruppo(e.target.value)}
                  type="text"
                  name="nomeGruppo"
                  id="nomeGruppo"
                  value={nomeGruppo}
                />
                <button
                  type="submit"
                  disabled={!nomeGruppo.trim()}
                  className="rounded-r-md h-7 p-1 bg-blue-300 flex items-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  crea
                </button>
              </div>
              {errore && <p className="text-red-400 text-center">{errore}</p>}
            </form>
            <button
              className="p-1 flex items-center gap-2 cursor-pointer border-b-2 border-transparent hover:border-gray-600 text-sm"
              onClick={() => setVista("menu")}
            >
              <ArrowLeftToLine size={15} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
        {vista === "elenco" && (
          <>
            <p>Elenco gruppi:</p>
            {gruppi.length === 0 && <p>Non hai ancora gruppi</p>}
            <ul>
              {gruppi.map((g) => (
                <li
                  className="flex gap-2 items-center cursor-pointer border-b-2 border-transparent hover:border-gray-600"
                  onClick={()=> onSelectGruppo(g)}
                  key={g.id}
                >
                  <Users size={15} /> {g.nome}
                </li>
              ))}
            </ul>
            <button
              className="p-1 flex items-center gap-2 cursor-pointer border-b-2 border-transparent hover:border-gray-600 text-sm"
              onClick={() => setVista("menu")}
            >
              <ArrowLeftToLine size={15} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
        {vista === "entra" && (
          <>
            <form
              onSubmit={unisciti}
              className="flex flex-col items-center gap-4"
            >
              <label htmlFor="codice" className="text-white">
                Codice d'invito
              </label>
              <div className="flex justify-center">
                <input
                  className="bg-white rounded-l-md h-7 p-1 pl-5 block w-4/5 text-black uppercase"
                  onChange={(e) => setCodice(e.target.value)}
                  type="text"
                  name="codice"
                  id="codice"
                  value={codice}
                />
                <button
                  type="submit"
                  disabled={!codice.trim()}
                  className="rounded-r-md h-7 p-1 bg-blue-300 flex items-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  entra
                </button>
              </div>
              {erroreCodice && (
                <p className="text-red-400 text-center">{erroreCodice}</p>
              )}
            </form>
            <button
              className="p-1 flex items-center gap-2 cursor-pointer border-b-2 border-transparent hover:border-gray-600 text-sm"
              onClick={() => setVista("menu")}
            >
              <ArrowLeftToLine size={15} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
      </div>
    </>
  );
}
export default HouseholdPanel;
