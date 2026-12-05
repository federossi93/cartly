import { useEffect, useState } from "react";
import "./App.css";
import { User, LogOut, Bell, Plus, Trash, Search, Circle } from "lucide-react";

interface Product {
  id: string;
  name: string;
  done: boolean;
}

function App() {
  const iconSize = 20;
  const [product, setProduct] = useState<string>("");
  const [productList, setProductList] = useState<Product[]>(() => {
    const saved = localStorage.getItem("productList");
    if (saved === null) return [];
    return JSON.parse(saved);
  });
  const toBuy = productList.filter((p) => !p.done);
  const bought = productList.filter((p) => p.done);

  function addProduct() {
    if (!product.trim()) return;
    setProductList([
      ...productList,
      { id: crypto.randomUUID(), name: product.trim(), done: false },
    ]);
    setProduct("");
  }

  function removeProduct(id: string) {
    setProductList(productList.filter((p) => p.id !== id));
  }

  function removeAllProduct(){
    setProductList(productList.filter((products) => !products.done))
    
  }

  function toggleProduct(id: string) {
    const newList = productList.map((p) => {
      if (p.id == id) {
        return { ...p, done: !p.done };
      }
      return p;
    });
    setProductList(newList);
  }

  useEffect(() => {
    localStorage.setItem("productList", JSON.stringify(productList));
  }, [productList]);

  return (
    <>
      <div className="bg-slate-800">
        <div className="flex items-center justify-center text-white h-25 gap-15">
          <div>
            <h1 className="uppercase font-bold text-4xl">Cartly</h1>
            <span>La tua lista intelligente</span>
          </div>
          <div className="flex gap-6 bg-gray-800 p-4 border-2 rounded-4xl">
            <button
              aria-label="Profilo"
              title="Profilo"
              className="cursor-pointer hover:text-blue-300"
            >
              <User size={iconSize} />
            </button>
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
            >
              <LogOut size={iconSize} />
            </button>
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addProduct();
        }}
        className="p-6 flex gap-4 justify-center relative flex-1"
      >
        <Search
          size={iconSize}
          className="absolute left-8 top-1/2 -translate-y-1/2 text-white"
        />
        <input
          className="bg-gray-800 rounded-md h-12 flex-1 text-white pl-10"
          type="text"
          aria-label="Nuovo prodotto"
          placeholder="Aggiungi un prodotto..."
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />
        <button
          aria-label="Aggiungi"
          className="cursor-pointer bg-blue-300 flex items-center justify-center w-12 rounded-md"
          type="submit"
        >
          <Plus size={iconSize} />
        </button>
      </form>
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
                    className={`cursor-pointer rounded-2xl ${item.done ? "bg-amber-500" : ""} `}
                    onClick={() => toggleProduct(item.id)}
                  >
                    <Circle />
                  </button>
                  {item.name}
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
          {bought.length > 0 && <div className="border-t-2 w-5/6 m-auto border-t-gray-800"></div>}
          <ul className="p-3 flex flex-col gap-2 ">
            {bought.map((item) => (
              <li
                key={item.id}
                className="p-3 bg-gray-800 rounded-md flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <button
                    className={`cursor-pointer rounded-2xl ${item.done ? "bg-blue-300" : ""} `}
                    onClick={() => toggleProduct(item.id)}
                  >
                    <Circle />
                  </button>
                  {item.name}
                </div>
              </li>
            ))}
          </ul>
          {bought.length > 0 && (
          <button
                  aria-label="Elimina"
                  className="flex items-center justify-center  gap-2 m-auto bg-red-500 rounded-md p-2 cursor-pointer hover:bg-red-600 hover:text-red-300 w-2/6"
                  onClick={removeAllProduct}>
                    <div>Elimina tutto</div>
                  <Trash size={iconSize}/>
          </button>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
