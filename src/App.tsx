import { useEffect, useState } from "react";
import "./App.css";
import { User, LogOut, Bell, Plus, Trash, Search, Circle } from "lucide-react";

function App() {
  const iconSize = 20;
  const [product, setProduct] = useState<string>("");
  const [productList, setProductList] = useState<string[]>(() => {
    const saved = localStorage.getItem("productList");
    if (saved === null) return [];
    return JSON.parse(saved);
  });
  const [selectedProductList, setSelectedProductList] = useState<string[]>(() => {
    const saved = localStorage.getItem("selectedproductList")
    if(saved === null) return []
    return JSON.parse(saved)
  })

  function addProduct() {
    if (!product.trim()) return ;
    setProductList([...productList, product.trim()]);
    setProduct("");
  }

  function removeProduct(index: number) {
    const newListItem = productList.filter(
      (_, itemIndex) => itemIndex !== index,
    );
    setProductList(newListItem);
  }

  function selectItem(index: number){
    console.log('selezione');
    const selectedItem = productList[index]
    console.log(selectedItem,'log seleceteditem');
    setSelectedProductList([...selectedProductList,selectedItem])
    removeProduct(index)
  }

  function unselectItem(){
    console.log('deselezione');
    
  }

  function remuveSelectedItem(){
    console.log('elimina');
  }

  useEffect(() => {
    localStorage.setItem("productList", JSON.stringify(productList));
    localStorage.setItem("selectedproductList", JSON.stringify(selectedProductList))
    console.log(selectedProductList);
    
  }, [productList,selectedProductList]);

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
              className="cursor-pointer hover:text-blue-300">
              <User size={iconSize} />
            </button>
            <button
              aria-label="Notifiche"
              title="Notifiche"
              className="cursor-pointer hover:text-blue-300">
              <Bell size={iconSize} />
            </button>
            <button
              aria-label="Esci"
              title="Esci"
              className="cursor-pointer hover:text-blue-300">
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
        className="p-6 flex gap-4 justify-center relative flex-1">
        <Search
          size={iconSize}
          className="absolute left-8 top-1/2 -translate-y-1/2 text-white"/>
        <input
          className="bg-gray-800 rounded-md h-12 flex-1 text-white pl-10"
          type="text"
          aria-label="Nuovo prodotto"
          placeholder="Aggiungi un prodotto..."
          value={product}
          onChange={(e) => setProduct(e.target.value)}/>
        <button
          aria-label="Aggiungi"
          className="cursor-pointer bg-blue-300 flex items-center justify-center w-12 rounded-md"
          type="submit">
          <Plus size={iconSize} />
        </button>
      </form>

      <div className="p-6">
        <div className="bg-gray-800 rounded-md text-white h-70">
          <ul className="p-3 flex flex-col gap-2">
            {productList.map((item, i) => (
              <li
                key={i}
                className="p-3 bg-gray-700 rounded-md flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <button className="bg-amber-500 rounded-2xl" onClick={() => selectItem(i)}><Circle/></button>
                  {item}
                </div>
                <button
                  aria-label={`Elimina ${item}`}
                  className="bg-red-500 rounded-md p-2 cursor-pointer hover:bg-red-600 hover:text-red-300"
                  onClick={() => removeProduct(i)}>
                  <Trash size={iconSize} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-gray-800 rounded-md text-white h-70">
          <ul className="p-3 flex flex-col gap-2">
            {selectedProductList.map((item, i) => (
              <li
                key={i}
                className="p-3 bg-gray-700 rounded-md flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <button className="bg-amber-500 rounded-2xl" onClick={() => unselectItem()}><Circle/></button>
                  {item}
                </div>
                <button
                  aria-label={`Elimina ${item}`}
                  className="bg-red-500 rounded-md p-2 cursor-pointer hover:bg-red-600 hover:text-red-300"
                  onClick={() => remuveSelectedItem()}>
                  <Trash size={iconSize} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
