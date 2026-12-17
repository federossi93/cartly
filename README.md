# Cartly

La lista della spesa condivisa, per la famiglia o per qualsiasi gruppo.

**[Prova l'app →](https://cartly-six-beta.vercel.app)**

<p>
  <img src="docs/login.png" width="24%" alt="Schermata di login">
  <img src="docs/suggerimenti.png" width="24%" alt="Suggerimenti mentre si scrive un prodotto">
  <img src="docs/lista.png" width="24%" alt="Lista con prodotti da comprare e acquistati">
  <img src="docs/gruppo.png" width="24%" alt="Un gruppo con membri e codice d'invito">
</p>

## Perché l'ho fatta

Mi serviva una lista della spesa per la  famiglia e facile da usare.

## Cosa fa

- Lista personale e liste di gruppo
- Gruppi con codice d'invito: chi lo crea può eliminarlo, chi partecipa può uscirne
- Sincronizzazione in tempo reale tra i membri del gruppo
- Per ogni prodotto di gruppo si vede chi l'ha aggiunto
- Suggerimenti mentre scrivi, che imparano le parole nuove sul tuo dispositivo
- Si installa sulla schermata Home come un'app ma è una PWA

## Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Supabase (Postgres, Auth, Realtime)
- **PWA:** vite-plugin-pwa
- **Test:** Vitest, Testing Library
- **Deploy:** Vercel

## Scelte tecniche

**Una PWA invece di un'app nativa.** Pubblicare un'app per iPhone richiede l'Apple Developer Program, che è a pagamento. Una PWA si apre da Safari, si aggiunge alla Home e si aggiorna a ogni deploy, senza passare dall'App Store.

**Supabase invece di un backend mio.** Autenticazione, database e realtime ci sono già, e ho potuto concentrarmi sull'app.

**I permessi stanno nel database.** Chi può leggere o modificare cosa è deciso dalle policy di Row Level Security di Postgres. Il frontend nasconde i bottoni, ma non è lui a proteggere i dati: per esempio, solo chi ha creato un gruppo può eliminarlo, anche se la richiesta arrivasse dalla console del browser.

## Avviarla in locale

Servono Node.js e un progetto [Supabase](https://supabase.com).

1. Installa le dipendenze:

   ```bash
   npm install
   ```

2. Nel SQL Editor di Supabase esegui, in ordine, i file della cartella [`sql/`](sql).

3. Crea un file `.env.local` con URL e chiave pubblica del tuo progetto:

   ```
   VITE_SUPABASE_URL=https://<progetto>.supabase.co
   VITE_SUPABASE_KEY=<chiave pubblica>
   ```

4. Avvia:

   ```bash
   npm run dev
   ```

## Comandi

| Comando | Cosa fa |
|---|---|
| `npm run dev` | server di sviluppo |
| `npm run build` | controllo dei tipi e build di produzione |
| `npm run preview` | anteprima della build |
| `npm test` | test |
| `npm run lint` | ESLint |
