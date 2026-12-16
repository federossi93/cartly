import { useState } from "react";
import { supabase } from "../supabase";

export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

type FormError = {
  field: "email" | "password" | "confirm" | "form";
  message: string;
};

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
    <>
      {isRegister ? (
        <>
          <div className="min-h-screen flex justify-center items-center px-4">
            <div className="bg-gray-800 p-6 rounded-xl flex flex-col gap-4 w-full max-w-sm">
              {/**Form di registazione */}
              <form onSubmit={handleRegister}>
                <div>
                  <label htmlFor="email" className="text-white">
                    Email
                  </label>
                  <input
                    className="bg-white rounded-md h-10 pl-5 block w-full"
                    type="email"
                    name="email"
                    id="email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                  />
                </div>
                <div>
                  <label htmlFor="nome" className="text-white">
                    Nome
                  </label>
                  <input
                    className="bg-white rounded-md h-10 pl-5 block w-full"
                    type="text"
                    name="nome"
                    id="nome"
                    onChange={(e) => setNome(e.target.value)}
                    value={nome}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="text-white">
                    Password
                  </label>{" "}
                  <input
                    className="bg-white rounded-md h-10 pl-5 block w-full"
                    type="password"
                    name="password"
                    id="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                  />
                </div>
                <div>
                  <label htmlFor="confermaPassword" className="text-white">
                    Conferma Password
                  </label>
                  <input
                    className="bg-white rounded-md h-10 pl-5 block w-full"
                    type="password"
                    name="confermaPassword"
                    id="confermaPassword"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    value={confirmPassword}
                  />
                </div>
                <div className="flex justify-center mt-5">
                  <button
                    className={`cursor-pointer  h-10 w-full rounded-xl disabled:opacity-50 disabled:cursor-not-allowed ${succesMessage ? "bg-green-500" : "bg-blue-300"}`}
                    disabled={
                      email.trim().length === 0 ||
                      nome.trim().length === 0 ||
                      password.trim().length === 0 ||
                      confirmPassword.trim().length === 0
                    }
                  >
                    {`${succesMessage ? "Successo" : "Registrati"}`}
                  </button>
                </div>
              </form>
              <div className="flex justify-center">
                <button
                  className="cursor-pointer text-blue-300 h-10 text-sm"
                  onClick={() => switchMode(false)}
                >
                  Torna al Login
                </button>
              </div>
              <div className="text-red-600 h-10 text-sm ml-5">
                <p>{formError ? formError.message : ""}</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/**Form di login */}
          <div className="min-h-screen flex justify-center items-center px-4">
            <div className="bg-gray-800 p-6 rounded-xl flex flex-col gap-4 w-full max-w-sm">
              <form onSubmit={handleLogin}>
                <div>
                  <label htmlFor="email" className="text-white">
                    Email
                  </label>
                  <input
                    className="bg-white rounded-md h-10 pl-5 block w-full"
                    type="email"
                    name="email"
                    id="email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="text-white">
                    Password
                  </label>
                  <input
                    className="bg-white rounded-md h-10 pl-5 block w-full"
                    type="password"
                    name="password"
                    id="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                  />
                </div>
                <div className="flex justify-center mt-5">
                  <button
                    className="cursor-pointer bg-blue-300 h-10 w-full rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={
                      email.trim().length === 0 || password.trim().length === 0
                    }
                  >
                    LogIn
                  </button>
                </div>
              </form>
              <div className="flex justify-center items-center">
                <button
                  className="cursor-pointer text-blue-300 h-10 text-sm"
                  onClick={() => switchMode(true)}
                >
                  Non hai un account? Registrati
                </button>
              </div>
              <div className="text-red-600 h-10 text-sm ml-5">
                <span>{formError ? formError.message : ""}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
export default Login;
