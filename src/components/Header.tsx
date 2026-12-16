import { LogOut, Bell } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import HouseholdPanel from "./HouseholdPanel";
import type { Household } from "../types";

interface HeaderProps {
  iconSize: number;
  nomeUtente: string;
  onLogout: () => void;
  onSelectGruppo: (g: Household) => void;
}

function Header({
  iconSize,
  nomeUtente,
  onLogout,
  onSelectGruppo,
}: HeaderProps) {
  const [isOpenHousehold, setIsOpenHousehold] = useState<boolean>(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function chiudiSeFuori(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpenHousehold(false);
      }
    }
    document.addEventListener("mousedown", chiudiSeFuori);
    return () => document.removeEventListener("mousedown", chiudiSeFuori);
  }, []);

  return (
    <div className="bg-slate-800">
      <div className="flex items-center justify-center text-white h-25 gap-15">
        <div>
          <h1 className="uppercase font-bold text-4xl">Cartly</h1>
          <span>La tua lista di gruppo</span>
        </div>
        <div className="flex items-center gap-6 bg-gray-800 p-4 border-2 rounded-4xl">
          <div ref={wrapperRef} className="relative flex">
            <button
              aria-label="Profilo"
              title="Profilo"
              className="cursor-pointer"
              onClick={() => setIsOpenHousehold(!isOpenHousehold)}
            >
              <p className="bg-blue-300 h-7 w-7 rounded-md flex items-center justify-center text-sm leading-none hover:text-blue-400">
                {nomeUtente.charAt(0).toUpperCase()}
              </p>
            </button>
            {isOpenHousehold && (
              <HouseholdPanel
                onSelectGruppo={(g) => {
                  onSelectGruppo(g);
                  setIsOpenHousehold(false);
                }}
              />
            )}
          </div>

          <button
            aria-label="Notifiche"
            title="Notifiche"
            className="cursor-pointer hover:text-blue-300"
          >
            <Bell size={iconSize} />
          </button>
          <button
            aria-label="Esci"
            title="Esci"
            className="cursor-pointer hover:text-blue-300"
            onClick={onLogout}
          >
            <LogOut size={iconSize} />
          </button>
        </div>
      </div>
    </div>
  );
}
export default Header;
