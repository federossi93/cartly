import { Trash, Check } from "lucide-react";
import type { Product } from "../types";

interface ProductListProps {
  toBuy: Product[];
  bought: Product[];
  toggleProduct: (id: string) => void;
  removeProduct: (id: string) => void;
  removeAllProduct: () => void;
  iconSize: number;
  mostraAutore: boolean;
}

function ProductList({toBuy,bought,toggleProduct,removeProduct,removeAllProduct,iconSize,mostraAutore}: ProductListProps ) {
  // riga di un prodotto: il cerchio (toggle) a sinistra, nome e autore al centro
  function nomeEAutore(item: Product, comprato = false) {
    return (
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={`break-words text-[1.05rem] font-medium ${comprato ? "text-ios-label2 line-through decoration-ios-label3" : ""}`}
        >
          {item.name}
        </span>
        {mostraAutore && item.profiles && (
          <span className="text-xs text-ios-label2">
            Aggiunto da: {item.profiles.nome}
          </span>
        )}
      </div>
    );
  }

  if (toBuy.length === 0 && bought.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[20px] bg-ios-elevated px-6 py-14 text-center">
        <img src="/pwa-192x192.png" alt="" className="mb-4 h-20 w-20 rounded-[22%]" />
        <p className="text-lg font-bold">La lista è vuota</p>
        <p className="mt-1 text-[0.95rem] text-ios-label2">
          Aggiungi il primo prodotto qui sopra
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="text-white">
        {toBuy.length > 0 && (
          <ul className="mb-5 overflow-hidden rounded-2xl bg-ios-elevated">
            {toBuy.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 border-b border-ios-separator px-4 py-3 last:border-b-0"
              >
                <button
                  aria-label={`Toggle ${item.name}`}
                  className="-m-2 flex shrink-0 items-center justify-center p-2"
                  onClick={() => toggleProduct(item.id)}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ios-label3" />
                </button>
                {nomeEAutore(item)}
                <button
                  aria-label={`Elimina ${item.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ios-red/15 text-ios-red transition active:scale-90 active:bg-ios-red active:text-white"
                  onClick={() => removeProduct(item.id)}
                >
                  <Trash size={iconSize - 2} />
                </button>
              </li>
            ))}
          </ul>
        )}
        {/*List bought*/}
        {bought.length > 0 && (
          <div className="overflow-hidden rounded-2xl bg-ios-elevated opacity-70">
            <p className="px-4 pb-1.5 pt-3.5 text-xs font-semibold uppercase tracking-wider text-ios-label2">
              Acquistati
            </p>
            <ul>
              {bought.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 border-b border-ios-separator px-4 py-3 last:border-b-0"
                >
                  <button
                    aria-label={`Toggle ${item.name}`}
                    className="-m-2 flex shrink-0 items-center justify-center p-2"
                    onClick={() => toggleProduct(item.id)}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ios-green bg-ios-green">
                      <Check size={14} strokeWidth={4} />
                    </span>
                  </button>
                  {nomeEAutore(item, true)}
                </li>
              ))}
            </ul>
          </div>
        )}
        {bought.length > 0 && (
          <button
            aria-label="Elimina i prodotti"
            className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-[14px] bg-ios-red/15 px-5 py-3.5 font-semibold text-ios-red transition active:scale-[0.97] active:bg-ios-red active:text-white"
            onClick={removeAllProduct}
          >
            <Trash size={iconSize} />
            <span>Elimina tutto</span>
          </button>
        )}
      </div>
    </>
  );
}

export default ProductList;
