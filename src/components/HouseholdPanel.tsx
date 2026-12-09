import { useState } from "react";
import { ArrowLeftToLine, StickyNotePlus, Layers, Ticket } from "lucide-react";

function HouseholdPanel() {
  const [vista, setVista] = useState<"menu" | "crea" | "elenco" | "entra">(
    "menu",
  );
  return (
    <>
      <div className="w-72 p-4 absolute left-1/2 -translate-x-1/2 mt-12 rounded-xl bg-gray-800 border border-gray-600 shadow-lg z-10 flex flex-col gap-4 items-center">
        <p className="p-1 border-b border-gray-600">Gestione gruppi</p>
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
                Entra con un codice
              </div>
            </button>
          </>
        )}
        {vista === "crea" && (
          <>
            <p>crea</p>
            <button
              className="p-1 flex items-center gap-2 border-b-2 border-transparent hover:border-gray-600"
              onClick={() => setVista("menu")}
            >
              <ArrowLeftToLine size={15} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
        {vista === "elenco" && (
          <>
            <p>elenco</p>
            <button
              className="p-1 flex items-center gap-2 border-b-2 border-transparent hover:border-gray-600"
              onClick={() => setVista("menu")}
            >
              <ArrowLeftToLine size={15} />
              <span>Torna al menù</span>
            </button>
          </>
        )}
        {vista === "entra" && (
          <>
            <p>codice:....</p>
            <button
              className="p-1 flex items-center gap-2 border-b-2 border-transparent hover:border-gray-600"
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
