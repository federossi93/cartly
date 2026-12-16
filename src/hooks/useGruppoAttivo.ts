import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../supabase";
import type { Household } from "../types";

// una chiave per utente: chi accede dallo stesso dispositivo non eredita la scelta di un altro
const chiave = (userId: string) => `cartly:gruppo:${userId}`;

// tiene il gruppo attivo e lo ricorda anche dopo aver chiuso e riaperto l'app
function useGruppoAttivo(sessione: Session | null) {
  // scelta = gruppo scelto da un certo utente; null = non ancora ripristinato
  const [scelta, setScelta] = useState<{
    utente: string;
    gruppo: Household | null;
  } | null>(null);
  const userId = sessione?.user.id;

  // valori derivati: al logout (userId undefined) tornano da soli a "nessun gruppo"
  const gruppoAttivo = scelta && scelta.utente === userId ? scelta.gruppo : null;
  const pronto = !userId || scelta?.utente === userId;

  // all'avvio (o al login) ritrova il gruppo salvato, se esiste ancora
  useEffect(() => {
    if (!userId) return;
    let annullato = false;
    const salvato = localStorage.getItem(chiave(userId));

    const richiesta = salvato
      ? supabase
          .from("households")
          .select("id, nome, invite_code, created_by")
          .eq("id", salvato)
          .maybeSingle<Household>()
      : Promise.resolve({ data: null, error: null });

    richiesta.then(({ data, error }) => {
      if (annullato) return;
      // gruppo sparito o non più accessibile: dimentica la scelta.
      // Con un errore di rete invece la tengo, per riprovare alla prossima apertura
      if (salvato && !data && !error) localStorage.removeItem(chiave(userId));
      // se nel frattempo l'utente ha già scelto a mano, non sovrascrivo
      setScelta((prima) =>
        prima?.utente === userId ? prima : { utente: userId, gruppo: data },
      );
    });
    return () => {
      annullato = true;
    };
  }, [userId]);

  function selezionaGruppo(gruppo: Household | null) {
    if (!userId) return;
    setScelta({ utente: userId, gruppo });
    if (gruppo) localStorage.setItem(chiave(userId), gruppo.id);
    else localStorage.removeItem(chiave(userId));
  }

  return { gruppoAttivo, selezionaGruppo, pronto };
}

export default useGruppoAttivo;
