import { Trash, Circle } from "lucide-react";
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
  return (
    <>
      <div className="p-6">
        <div className="rounded-md text-white h-70">
          <ul className="p-3 flex flex-col gap-2">
            {toBuy.map((item) => (
              <li
                key={item.id}
                className="p-3 bg-gray-800 rounded-md flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <button
                  aria-label={`Toggle ${item.name}`}
                    className={`cursor-pointer rounded-2xl ${item.done ? "bg-amber-500" : ""} `}
                    onClick={() => toggleProduct(item.id)}
                  >
                    <Circle />
                  </button>
                  <div className="flex flex-col">
                    {item.name}
                    {mostraAutore && item.profiles && (
                      <span className="text-xs text-gray-400">
                        Aggiunto da: {item.profiles.nome}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  aria-label={`Elimina ${item.name}`}
                  className="bg-red-500 rounded-md p-2 cursor-pointer hover:bg-red-600 hover:text-red-300"
                  onClick={() => removeProduct(item.id)}
                >
                  <Trash size={iconSize} />
                </button>
              </li>
            ))}
          </ul>
          {/*List bought*/}
          {bought.length > 0 && (
            <div className="border-t-2 w-5/6 m-auto border-t-gray-800"></div>
          )}
          <ul className="p-3 flex flex-col gap-2 ">
            {bought.map((item) => (
              <li
                key={item.id}
                className="p-3 bg-gray-800 rounded-md flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <button
                    aria-label={`Toggle ${item.name}`}
                    className={`cursor-pointer rounded-2xl ${item.done ? "bg-blue-300" : ""} `}
                    onClick={() => toggleProduct(item.id)}
                  >
                    <Circle />
                  </button>
                  <div className="flex flex-col">
                    {item.name}
                    {mostraAutore && item.profiles && (
                      <span className="text-xs text-gray-400">
                        Aggiunto da: {item.profiles.nome}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {bought.length > 0 && (
            <button
              aria-label="Elimina i prodotti"
              className="flex items-center justify-center  gap-2 m-auto bg-red-500 rounded-md p-2 cursor-pointer hover:bg-red-600 hover:text-red-300 w-2/6"
              onClick={removeAllProduct}
            >
              <div>Elimina tutto</div>
              <Trash size={iconSize} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductList;
