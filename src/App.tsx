import { useEffect, useState } from "react";
import "./App.css";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import type { Product, Household } from "./types";
import Header from "./components/Header";
import { supabase } from "./supabase";
import type { Session } from "@supabase/supabase-js";
import Login from "./components/Login";
import GroupInfo from "./components/GroupInfo";

function App() {
  const iconSize = 20;
  const [loading, setLoading] = useState<boolean>(true);
  const [sessione, setSessione] = useState<Session | null>(null);
  const [userName, setUserName] = useState<string>("")
  const [product, setProduct] = useState<string>("");
  const [productList, setProductList] = useState<Product[]>([]);
  const [gruppoAttivo, setGruppoAttivo] =useState<Household | null>(null)
  const toBuy = productList.filter((p) => !p.done);
  const bought = productList.filter((p) => p.done);

  async function addProduct() {
    if (!product.trim()) return;
    const { data, error } = await supabase
      .from("products")
      .insert({
        name: product.trim(),
        done: false,
        household_id: gruppoAttivo?.id ?? null,
      })
      .select("*, profiles(nome)")
      .single<Product>();
    if (error) {
      console.error("c'è un errore:", error);
      return;
    }
    setProductList([...productList, data]);
    setProduct("");
  }

  async function removeProduct(id: string) {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      console.error("c'è un errore:", error);
      return;
    }
    setProductList(productList.filter((p) => p.id !== id));
  }

  async function removeAllProduct() {
    const query = supabase.from("products").delete().eq("done", true);
    const { error } = await (gruppoAttivo
      ? query.eq("household_id", gruppoAttivo.id)
      : query.is("household_id", null));
    if (error) {
      console.error("c'è un errore:", error);
      return;
    }
    setProductList(productList.filter((products) => !products.done));
  }

  async function toggleProduct(id: string) {
    const current = productList.find((p) => p.id === id);
    if (!current) return;
    const { data, error } = await supabase
      .from("products")
      .update({ done: !current.done })
      .eq("id", id)
      .select("*, profiles(nome)")
      .single<Product>();
    if (error) {
      console.error("c'è un errore:", error);
      return;
    }
    setProductList(productList.map((p) => (p.id === id ? data : p)));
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
  }, []);


  useEffect(() => {
    // raccolta dati della lista attiva (personale o di gruppo)
    if (!sessione) return;

    function caricaProdotti() {
      const query = supabase
        .from("products")
        .select("*, profiles(nome)")
        .order("created_at", { ascending: true });

      // null non si confronta con eq: serve is
      const filtrata = gruppoAttivo
        ? query.eq("household_id", gruppoAttivo.id)
        : query.is("household_id", null);

      filtrata.then(({ data, error }) => {
        if (error) {
          console.error("c'è un errore:", error);
        } else if (data) {
          setProductList(data);
        }
        setLoading(false);
      });
    }

    caricaProdotti();

    // lista di gruppo: ricarica quando qualcuno cambia i prodotti
    if (!gruppoAttivo) return;
    const canale = supabase
      .channel(`products-${gruppoAttivo.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "products",
          filter: `household_id=eq.${gruppoAttivo.id}`,
        },
        () => caricaProdotti(),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(canale);
    };
  }, [sessione, gruppoAttivo]);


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
