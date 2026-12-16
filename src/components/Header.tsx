import { LogOut } from "lucide-react";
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

  const iconBtn =
    "flex h-10 w-10 items-center justify-center rounded-full text-ios-label2 transition active:scale-90";

  return (
    <header className="px-1 pb-5 pt-6">
      {/* "relative": il pannello gruppi si posiziona rispetto a questa riga */}
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <h1 className="bg-gradient-to-r from-ios-blue to-[#64d2ff] bg-clip-text pb-1 font-brand text-[2.4rem] font-bold leading-[1.1] text-transparent">
            Cartly
          </h1>
          <span className="mt-1 block text-[0.95rem] font-medium text-ios-label2">
            La tua lista di gruppo
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1 rounded-full bg-ios-elevated p-1">
          <div ref={wrapperRef} className="flex">
            <button
              aria-label="Profilo"
              title="Profilo"
              className="flex h-10 w-10 items-center justify-center rounded-full transition active:scale-90"
              onClick={() => setIsOpenHousehold(!isOpenHousehold)}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ios-blue text-sm font-bold leading-none">
                {nomeUtente.charAt(0).toUpperCase()}
              </span>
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
            aria-label="Esci"
            title="Esci"
            className={`${iconBtn} hover:bg-ios-red/20 hover:text-ios-red`}
            onClick={onLogout}
          >
            <LogOut size={iconSize} />
          </button>
        </div>
      </div>
    </header>
  );
}
export default Header;
