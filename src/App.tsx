import { useEffect, useState } from "react";
import "./App.css";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Header from "./components/Header";
import { supabase } from "./supabase";
import type { Session } from "@supabase/supabase-js";
import Login from "./components/Login";
import GroupInfo from "./components/GroupInfo";
import useProducts from "./hooks/useProducts";
import useGruppoAttivo from "./hooks/useGruppoAttivo";
import Toast from "./components/Toast";

function App() {
  const iconSize = 20;
  const [sessione, setSessione] = useState<Session | null>(null);
  const [userName, setUserName] = useState<string>("")
  const [product, setProduct] = useState<string>("");
  const { gruppoAttivo, selezionaGruppo, pronto } = useGruppoAttivo(sessione);
  const [errore, setErrore] = useState<string>("");
  const {
    productList,
    loading,
    createProduct,
    removeProduct,
    removeAllProduct,
    toggleProduct,
  } = useProducts(sessione, gruppoAttivo, setErrore);
  const toBuy = productList.filter((p) => !p.done);
  const bought = productList.filter((p) => p.done);

  async function addProduct(name: string) {
    const ok = await createProduct(name);
    if (ok) setProduct("");
    return ok;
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
      setErrore("Non è stato possibile lasciare il gruppo");
      return;
    }
    selezionaGruppo(null);
  }

  async function deleteGroup() {
    if (!gruppoAttivo) return;
    // select: se la RLS blocca il delete non c'è errore, tornano solo 0 righe
    const { data, error } = await supabase
      .from("households")
      .delete()
      .eq("id", gruppoAttivo.id)
      .select("id");
    if (error || data.length === 0) {
      console.error("c'è un errore:", error);
      setErrore("Non è stato possibile eliminare il gruppo");
      return;
    }
    selezionaGruppo(null);
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("c'è un errore", error);
      setErrore("Non è stato possibile uscire, riprova");
    }
  }

  // l'avviso sparisce da solo dopo 4 secondi (o toccandolo)
  useEffect(() => {
    if (!errore) return;
    const timer = setTimeout(() => setErrore(""), 4000);
    return () => clearTimeout(timer);
  }, [errore]);

  useEffect(() => {
    // legge la sessione e si aggiorna a login e logout
    supabase.auth.getSession().then(({ data }) => {
      setSessione(data.session);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessione(session);
      if(!session){
        setUserName("")
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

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
      {errore && <Toast messaggio={errore} onClose={() => setErrore("")} />}
      {sessione ? (
        // max-w + safe-area: su telefono lascia spazio a tacca e barra home di iPhone
        <div className="mx-auto max-w-[500px] px-5 pb-[calc(40px+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)]">
          <Header iconSize={iconSize} nomeUtente={userName} onLogout={logout} onSelectGruppo={selezionaGruppo}/>
          {gruppoAttivo && (
            <GroupInfo
              gruppo={gruppoAttivo}
              onClose={() => selezionaGruppo(null)}
              onLeave={
                gruppoAttivo.created_by === sessione.user.id ? null : leaveGroup
              }
              onDelete={
                gruppoAttivo.created_by === sessione.user.id ? deleteGroup : null
              }
            />
          )}
          <ProductForm
            value={product}
            onChange={setProduct}
            onSubmit={addProduct}
            iconSize={iconSize}
          />
          {loading || !pronto ? (
            <p className="py-10 text-center text-ios-label2">Caricamento...</p>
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
        </div>
      ) : (
        <Login />
      )}
    </>
  );
}

export default App;
