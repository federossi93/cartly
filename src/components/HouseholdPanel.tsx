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

// classi condivise dalle quattro viste del pannello
const menuBtn =
  "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-base font-medium transition active:bg-ios-secondary";
const backBtn =
  "flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm text-ios-label2 transition active:bg-ios-secondary";
const etichetta = "px-1 text-sm font-medium text-ios-label2";
const campo =
  "h-12 w-full rounded-xl bg-ios-secondary px-4 text-base text-white outline-none transition placeholder:text-ios-label3 focus:ring-2 focus:ring-ios-blue";
const invio =
  "h-11 w-full rounded-xl bg-ios-blue font-semibold text-white transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40";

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
      {/* right-0 top-full: si aggancia sotto l'header, mai fuori dallo schermo */}
      <div className="absolute right-0 top-full z-20 mt-2 flex w-[min(18rem,calc(100vw-2.5rem))] flex-col gap-2 rounded-2xl border border-ios-separator bg-ios-elevated p-2 text-sm shadow-2xl">
        {vista === "menu" && (
          <>
            <button className={menuBtn} onClick={() => setVista("crea")}>
              <StickyNotePlus size={18} />
              <span>Crea un gruppo</span>
            </button>
            <button className={menuBtn} onClick={() => setVista("elenco")}>
              <Layers size={18} />
              <span>I tuoi gruppi</span>
            </button>
            <button className={menuBtn} onClick={() => setVista("entra")}>
              <Ticket size={18} />
              <span>Unisciti a un gruppo</span>
            </button>
          </>
        )}
        {vista === "crea" && (
          <>
            <form onSubmit={creaGruppo} className="flex flex-col gap-3 px-1 pt-1">
              <label htmlFor="nomeGruppo" className={etichetta}>
                Crea nuovo gruppo
              </label>
              <input
                className={campo}
                onChange={(e) => setNomeGruppo(e.target.value)}
                type="text"
                name="nomeGruppo"
                id="nomeGruppo"
                value={nomeGruppo}
                placeholder="Es. Casa, Vacanze"
                autoComplete="off"
                maxLength={40}
              />
              <button type="submit" disabled={!nomeGruppo.trim()} className={invio}>
                Crea
              </button>
              {errore && <p className="px-1 text-ios-red">{errore}</p>}
            </form>
            <button className={backBtn} onClick={() => setVista("menu")}>
              <ArrowLeftToLine size={16} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
        {vista === "elenco" && (
          <>
            <p className="px-3 pt-2 text-ios-label2">Elenco gruppi:</p>
            {gruppi.length === 0 && <p className="px-3">Non hai ancora gruppi</p>}
            <ul>
              {gruppi.map((g) => (
                <li
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-base font-medium transition active:bg-ios-secondary"
                  onClick={() => onSelectGruppo(g)}
                  key={g.id}
                >
                  <Users size={18} /> {g.nome}
                </li>
              ))}
            </ul>
            <button className={backBtn} onClick={() => setVista("menu")}>
              <ArrowLeftToLine size={16} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
        {vista === "entra" && (
          <>
            <form onSubmit={unisciti} className="flex flex-col gap-3 px-1 pt-1">
              <label htmlFor="codice" className={etichetta}>
                Codice d'invito
              </label>
              <input
                className={`${campo} text-center font-mono uppercase tracking-widest`}
                onChange={(e) => setCodice(e.target.value)}
                type="text"
                name="codice"
                id="codice"
                value={codice}
                placeholder="CODICE"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
              />
              <button type="submit" disabled={!codice.trim()} className={invio}>
                Entra
              </button>
              {erroreCodice && <p className="px-1 text-ios-red">{erroreCodice}</p>}
            </form>
            <button className={backBtn} onClick={() => setVista("menu")}>
              <ArrowLeftToLine size={16} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
      </div>
    </>
  );
}
export default HouseholdPanel;
