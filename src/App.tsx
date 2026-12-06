import { useEffect, useState } from "react";
import "./App.css";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import type { Product } from "./types";
import Header from "./components/Header";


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

  function removeAllProduct() {
    setProductList(productList.filter((products) => !products.done));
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
      <Header iconSize={iconSize}/>
      <ProductForm value={product} onChange={setProduct} onSubmit={addProduct} iconSize={iconSize}/>
      <ProductList toBuy={toBuy} bought={bought} toggleProduct={toggleProduct} removeProduct={removeProduct} removeAllProduct={removeAllProduct} iconSize={iconSize}/>
    </>
  );
}

export default App;
