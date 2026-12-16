import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../supabase";
import type { Product, Household } from "../types";




function useProducts(
  sessione: Session | null,
  gruppoAttivo: Household | null,
  onError: (messaggio: string) => void,
) {
  const [productList, setProductList] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // al logout la lista si svuota: non deve restare all'utente successivo
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) setProductList([]);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // true se inserito: chi chiama può svuotare l'input
  async function createProduct(name: string) {
    if (!name.trim()) return false;
    const { data, error } = await supabase
      .from("products")
      .insert({
        name: name.trim(),
        done: false,
        household_id: gruppoAttivo?.id ?? null,
      })
      .select("*, profiles(nome)")
      .single<Product>();
    if (error) {
      console.error("c'è un errore:", error);
      onError("Non è stato possibile aggiungere il prodotto");
      return false;
    }
    setProductList([...productList, data]);
    return true;
  }

  async function removeProduct(id: string) {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      console.error("c'è un errore:", error);
      onError("Non è stato possibile eliminare il prodotto");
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
      onError("Non è stato possibile eliminare i prodotti acquistati");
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
      onError("Non è stato possibile aggiornare il prodotto");
      return;
    }
    setProductList(productList.map((p) => (p.id === id ? data : p)));
  }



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
          onError("Non è stato possibile caricare la lista");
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
  }, [sessione, gruppoAttivo, onError]);
  return {
    productList,
    loading,
    createProduct,
    removeProduct,
    removeAllProduct,
    toggleProduct,
  };
}

export default useProducts;
