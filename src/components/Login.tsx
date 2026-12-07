import { useState } from "react";
import { supabase } from "../supabase";


function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [succesMessage, setSuccesMessage] = useState<string>("")
  const [isRegister, setIsRegister] = useState<boolean>(false);

  async function handleLogin(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMessage("")
    const {error} = await supabase.auth.signInWithPassword({ email, password })
    if(error){
      setErrorMessage(error.message);
    }
  }

  async function handleRegister(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMessage("");
    if (password !== confirmPassword) {
      setErrorMessage("Le password non coincidono");
      return;
    }

    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setErrorMessage(error.message);
    }else{
      setEmail("")
      setPassword("")
      setConfirmPassword("")
      setSuccesMessage("Registrazione avvenuta con successo")
      setTimeout(() => setSuccesMessage(""), 3000)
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
                  <span className="text-red-600 pl-5">{errorMessage}</span>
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
                  <span className="text-red-600 pl-5">{errorMessage}</span>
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
                  <label htmlFor="password" className="text-white">
                    Conferma Password
                  </label>
                  <span className="text-red-600 pl-5">{errorMessage}</span>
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
                  <button className={`cursor-pointer  h-10 w-full rounded-xl ${succesMessage ? "bg-green-500" : "bg-blue-300"}`}>
                    {`${succesMessage ? "Successo" : "Registrati"}`}
                  </button>
                </div>
              </form>
              <div className="flex justify-center">
                <button
                  className="cursor-pointer text-blue-300 h-10 text-sm"
                  onClick={() => setIsRegister(false)}
                >
                  Login
                </button>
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
                  <span className="text-red-600 pl-5">{errorMessage}</span>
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
                  <span className="text-red-600 pl-5">{errorMessage}</span>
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
                  <button className="cursor-pointer bg-blue-300 h-10 w-full rounded-xl">
                    LogIn
                  </button>
                </div>
              </form>
              <div className="flex justify-center">
                <button
                  className="cursor-pointer text-blue-300 h-10 text-sm"
                  onClick={() => setIsRegister(true)}
                >
                  Non hai un account? Registrati
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
export default Login;
