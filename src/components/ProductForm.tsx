import { useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { suggerimenti } from "../suggerimenti";

// minuscolo e senza accenti: "caffe" deve trovare "caffè"
function normalizza(testo: string) {
  return testo.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

function capitalizza(testo: string) {
  const t = testo.trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

const base = suggerimenti.map(capitalizza);
const CHIAVE = "cartly:suggerimenti";

function leggiMiei(): string[] {
  try {
    const salvati: unknown = JSON.parse(localStorage.getItem(CHIAVE) ?? "[]");
    return Array.isArray(salvati)
      ? salvati.filter((s): s is string => typeof s === "string")
      : [];
  } catch {
    return [];
  }
}

interface ProductFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (name: string) => Promise<boolean>;
  iconSize: number
}
function ProductForm({ value, onChange, onSubmit, iconSize }: ProductFormProps) {
  const [aperta, setAperta] = useState(false);
  const [miei, setMiei] = useState(leggiMiei);

  function salvaMiei(nuovi: string[]) {
    setMiei(nuovi);
    try {
      localStorage.setItem(CHIAVE, JSON.stringify(nuovi));
    } catch (error) {
      console.error("c'è un errore:", error);
    }
  }

  async function aggiungi(testo: string) {
    const nome = capitalizza(testo);
    setAperta(false);
    if (!nome || !(await onSubmit(nome))) return;
    const esiste = [...miei, ...base].some((s) => normalizza(s) === normalizza(nome));
    if (!esiste) salvaMiei([...miei, nome]);
  }
  const cercato = normalizza(value);
  const risultati =
    aperta && cercato
      ? [...miei, ...base].filter((s) => normalizza(s).includes(cercato)).slice(0, 5)
      : [];

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          aggiungi(value);
        }}
        className="flex items-center gap-2.5 pb-5 pt-2.5"
      >
        <div
          className="relative min-w-0 flex-1"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setAperta(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setAperta(false);
          }}
        >
          <Search
            size={iconSize}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ios-label3"
          />
          <input
            className="h-11 w-full rounded-[14px] bg-ios-elevated pl-[42px] pr-4 text-base text-white outline-none transition placeholder:text-ios-label3 focus:bg-ios-secondary focus:ring-2 focus:ring-ios-blue"
            type="text"
            autoComplete="off"
            aria-label="Nuovo prodotto"
            placeholder="Aggiungi un prodotto..."
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setAperta(true);
            }}
          />
          {risultati.length > 0 && (
            // preventDefault: senza, l'input perde il focus e la lista sparisce prima del click
            <ul
              onMouseDown={(e) => e.preventDefault()}
              className="absolute inset-x-0 top-full z-10 mt-1.5 divide-y divide-white/10 overflow-hidden rounded-[14px] bg-ios-elevated shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
            >
              {risultati.map((s) => (
                <li key={s} className="flex">
                  <button
                    type="button"
                    className="flex h-11 w-full items-center px-4 text-left text-base text-white outline-none transition hover:bg-ios-secondary focus-visible:bg-ios-secondary active:bg-ios-secondary"
                    onClick={() => aggiungi(s)}
                  >
                    {s}
                  </button>
                  {miei.includes(s) && (
                    <button
                      type="button"
                      aria-label={`Elimina il suggerimento ${s}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center text-ios-label3 outline-none transition hover:text-white focus-visible:bg-ios-secondary active:bg-ios-secondary"
                      onClick={() => salvaMiei(miei.filter((m) => m !== s))}
                    >
                      <X size={iconSize} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          aria-label="Aggiungi"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-ios-blue to-[#0066cc] shadow-[0_4px_14px_rgba(10,132,255,0.4)] transition active:scale-90"
          type="submit"
        >
          <Plus size={iconSize} />
        </button>
      </form>
    </>
  );
}

export default ProductForm;
