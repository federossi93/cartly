import { useState } from "react";
import { supabase } from "../supabase";

export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

type FormError = {
  field: "email" | "password" | "confirm" | "form";
  message: string;
};

// classi condivise dai due form
const etichetta = "mb-1.5 block text-sm font-medium text-ios-label2";
const campo =
  "block h-12 w-full rounded-[14px] bg-ios-elevated px-4 text-base text-white outline-none transition focus:bg-ios-secondary focus:ring-2 focus:ring-ios-blue";
const bottone =
  "h-12 w-full rounded-2xl font-semibold text-white transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50";

function Login() {
  const [email, setEmail] = useState<string>("");
  const [nome, setNome] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [formError, setFormError] = useState<FormError | null>(null);
  const [succesMessage, setSuccesMessage] = useState<string>("");
  const [isRegister, setIsRegister] = useState<boolean>(false);

  function switchMode(register: boolean) {
    setIsRegister(register);
    setEmail("");
    setNome("");
    setPassword("");
    setConfirmPassword("");
    setFormError(null);
  }

  async function handleLogin(e: React.SyntheticEvent) {
    e.preventDefault();
    setFormError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setFormError({
        field: "form",
        message: "* Email o Password non corretti",
      });
    }
  }

  async function handleRegister(e: React.SyntheticEvent) {
    e.preventDefault();
    setFormError(null);
    if (!PASSWORD_REGEX.test(password)) {
      setFormError({
        field: "password",
        message:
          "* La password deve avere almeno 8 caratteri, una lettera e un numero",
      });
      return;
    }
    if (password !== confirmPassword) {
      setFormError({
        field: "confirm",
        message: "* Le password non coincidono",
      });
      return;
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { nome: nome.trim() } },
    });
    if (error) {
      if (error.code === "user_already_exists") {
        setFormError({ field: "email", message: "* Email già registrata" });
      } else {
        setFormError({
          field: "form",
          message: "* Registrazione fallita, riprova",
        });
      }
    } else {
      setEmail("");
      setNome("");
      setPassword("");
      setConfirmPassword("");
      setSuccesMessage("Registrazione avvenuta con successo");
      setTimeout(() => setSuccesMessage(""), 3000);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-[500px] flex-col justify-center px-7 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-[calc(2.5rem+env(safe-area-inset-top))]">
      <div className="mb-8 flex flex-col items-center text-center">
        <img
          src="/pwa-192x192.png"
          alt=""
          className="mb-5 h-24 w-24 rounded-[22%] shadow-[0_20px_40px_-10px_rgba(10,132,255,0.55)]"
        />
        <h1 className="bg-gradient-to-r from-ios-blue to-[#64d2ff] bg-clip-text pb-1 font-brand text-5xl font-bold leading-tight text-transparent">
          Cartly
        </h1>
        <p className="mt-2 text-ios-label2">La tua lista di gruppo</p>
      </div>

      {isRegister ? (
        /**Form di registazione */
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className={etichetta}>
              Email
            </label>
            <input
              className={campo}
              type="email"
              name="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>
          <div>
            <label htmlFor="nome" className={etichetta}>
              Nome
            </label>
            <input
              className={campo}
              type="text"
              name="nome"
              id="nome"
              onChange={(e) => setNome(e.target.value)}
              value={nome}
            />
          </div>
          <div>
            <label htmlFor="password" className={etichetta}>
              Password
            </label>
            <input
              className={campo}
              type="password"
              name="password"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>
          <div>
            <label htmlFor="confermaPassword" className={etichetta}>
              Conferma Password
            </label>
            <input
              className={campo}
              type="password"
              name="confermaPassword"
              id="confermaPassword"
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
            />
          </div>
          <button
            className={`${bottone} mt-2 ${succesMessage ? "bg-ios-green" : "bg-ios-blue"}`}
            disabled={
              email.trim().length === 0 ||
              nome.trim().length === 0 ||
              password.trim().length === 0 ||
              confirmPassword.trim().length === 0
            }
          >
            {`${succesMessage ? "Successo" : "Registrati"}`}
          </button>
        </form>
      ) : (
        /**Form di login */
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className={etichetta}>
              Email
            </label>
            <input
              className={campo}
              type="email"
              name="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>
          <div>
            <label htmlFor="password" className={etichetta}>
              Password
            </label>
            <input
              className={campo}
              type="password"
              name="password"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>
          <button
            className={`${bottone} mt-2 bg-ios-blue`}
            disabled={email.trim().length === 0 || password.trim().length === 0}
          >
            LogIn
          </button>
        </form>
      )}

      <button
        type="button"
        className="mt-4 min-h-11 text-sm text-ios-blue"
        onClick={() => switchMode(!isRegister)}
      >
        {isRegister ? "Torna al Login" : "Non hai un account? Registrati"}
      </button>
      <p className="min-h-10 text-center text-sm text-ios-red">
        {formError ? formError.message : ""}
      </p>
    </div>
  );
}
export default Login;
