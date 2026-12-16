// @vitest-environment jsdom

import Login from "./Login"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"

// vi.hoisted: le funzioni finte devono esistere prima che vi.mock venga eseguito
const { signIn, signUp } = vi.hoisted(() => ({ signIn: vi.fn(), signUp: vi.fn() }))
vi.mock("../supabase", () => ({
    supabase: { auth: { signInWithPassword: signIn, signUp } },
}))

beforeEach(() => {
    signIn.mockResolvedValue({ error: null })
    signUp.mockResolvedValue({ error: null })
})

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

function scrivi(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

function compilaRegistrazione(password: string, conferma: string) {
    render(<Login />)
    fireEvent.click(screen.getByText("Non hai un account? Registrati"))
    scrivi("Email", "a@b.it")
    scrivi("Nome", "Marco")
    scrivi("Password", password)
    scrivi("Conferma Password", conferma)
    fireEvent.click(screen.getByText("Registrati"))
}

// ---- login ----

it("login: il bottone è disattivato a campi vuoti", () => {
    render(<Login />)
    expect((screen.getByText("LogIn") as HTMLButtonElement).disabled).toBe(true)
})

it("login: chiama signInWithPassword con email e password", async () => {
    render(<Login />)
    scrivi("Email", "a@b.it")
    scrivi("Password", "cartly12")
    fireEvent.click(screen.getByText("LogIn"))
    await waitFor(() =>
        expect(signIn).toHaveBeenCalledWith({ email: "a@b.it", password: "cartly12" })
    )
})

it("login: mostra l'errore se le credenziali sono sbagliate", async () => {
    signIn.mockResolvedValue({ error: { message: "invalid" } })
    render(<Login />)
    scrivi("Email", "a@b.it")
    scrivi("Password", "sbagliata1")
    fireEvent.click(screen.getByText("LogIn"))
    expect(await screen.findByText("* Email o Password non corretti")).toBeTruthy()
})

// ---- registrazione ----

it("registrazione: password debole mostra l'errore e non chiama signUp", () => {
    compilaRegistrazione("abc", "abc")
    expect(screen.getByText(/almeno 8 caratteri/)).toBeTruthy()
    expect(signUp).not.toHaveBeenCalled()
})

it("registrazione: password diverse mostrano l'errore e non chiamano signUp", () => {
    compilaRegistrazione("cartly12", "cartly13")
    expect(screen.getByText("* Le password non coincidono")).toBeTruthy()
    expect(signUp).not.toHaveBeenCalled()
})

it("registrazione valida: chiama signUp con i dati e mostra Successo", async () => {
    compilaRegistrazione("cartly12", "cartly12")
    await waitFor(() =>
        expect(signUp).toHaveBeenCalledWith({
            email: "a@b.it",
            password: "cartly12",
            options: { data: { nome: "Marco" } },
        })
    )
    expect(await screen.findByText("Successo")).toBeTruthy()
})

it("registrazione: email già registrata mostra l'errore", async () => {
    signUp.mockResolvedValue({ error: { code: "user_already_exists" } })
    compilaRegistrazione("cartly12", "cartly12")
    expect(await screen.findByText("* Email già registrata")).toBeTruthy()
})

it("registrazione: un altro errore mostra il messaggio generico", async () => {
    signUp.mockResolvedValue({ error: { code: "altro" } })
    compilaRegistrazione("cartly12", "cartly12")
    expect(await screen.findByText("* Registrazione fallita, riprova")).toBeTruthy()
})

it("Torna al Login riporta al form di login", () => {
    render(<Login />)
    fireEvent.click(screen.getByText("Non hai un account? Registrati"))
    fireEvent.click(screen.getByText("Torna al Login"))
    expect(screen.getByText("LogIn")).toBeTruthy()
})
