import { useEffect, useState } from "react";
import "./App.css";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import type { Household } from "./types";
import Header from "./components/Header";
import { supabase } from "./supabase";
import type { Session } from "@supabase/supabase-js";
import Login from "./components/Login";
import GroupInfo from "./components/GroupInfo";
import useProducts from "./hooks/useProducts";

function App() {
  const iconSize = 20;
  const [sessione, setSessione] = useState<Session | null>(null);
  const [userName, setUserName] = useState<string>("")
  const [product, setProduct] = useState<string>("");
  const [gruppoAttivo, setGruppoAttivo] =useState<Household | null>(null)
  const {
    productList,
    setProductList,
    loading,
    createProduct,
    removeProduct,
    removeAllProduct,
    toggleProduct,
  } = useProducts(sessione, gruppoAttivo);
  const toBuy = productList.filter((p) => !p.done);
  const bought = productList.filter((p) => p.done);

  async function addProduct() {
    const ok = await createProduct(product);
    if (ok) setProduct("");
  }

  async function leaveGroup() {
    if (!gruppoAttivo || !sessione) return;
    const { error } = await supabase
      .from("household_members")
      .delete()
      .eq("household_id", gruppoAttivo.id)
      .eq("user_id", sessione.user.id);
    if (error) {
      console.error("c'è un errore:", error);
      return;
    }
    setGruppoAttivo(null);
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("c'è un errore", error);
    }
  }

  useEffect(() => {
    // legge la sessione e si aggiorna a login e logout
    supabase.auth.getSession().then(({ data }) => {
      setSessione(data.session);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessione(session);
      if(!session){
        setProductList([])
        setUserName("")
        setGruppoAttivo(null)
      }
    });
    return () => data.subscription.unsubscribe();
  }, [setProductList]);

  useEffect(() => {
    if(!sessione) return
    supabase
    .from("profiles")
    .select("nome")
    .eq("id", sessione.user.id)
    .single()
    .then(({data})=>{
      setUserName(data?.nome ?? "")
    })
  },[sessione])

  return (
    <>
      {sessione ? (
        <>
          <Header iconSize={iconSize} nomeUtente={userName} onLogout={logout} onSelectGruppo={setGruppoAttivo}/>
          {gruppoAttivo && (
            <GroupInfo
              gruppo={gruppoAttivo}
              onClose={() => setGruppoAttivo(null)}
              onLeave={
                gruppoAttivo.created_by === sessione.user.id ? null : leaveGroup
              }
            />
          )}
          <ProductForm
            value={product}
            onChange={setProduct}
            onSubmit={addProduct}
            iconSize={iconSize}
          />
          {loading ? (
            <p>Caricamento...</p>
          ) : (
            <ProductList
              toBuy={toBuy}
              bought={bought}
              toggleProduct={toggleProduct}
              removeProduct={removeProduct}
              removeAllProduct={removeAllProduct}
              iconSize={iconSize}
              mostraAutore={gruppoAttivo !== null}
            />
          )}
        </>
      ) : (
        <Login />
      )}
    </>
  );
}

export default App;
