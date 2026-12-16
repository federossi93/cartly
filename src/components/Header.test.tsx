// @vitest-environment jsdom

import Header from "./Header"
import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

// Header importa HouseholdPanel, che importa supabase: senza mock lancerebbe un errore
vi.mock("../supabase", () => ({ supabase: {} }))

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

const onLogout = vi.fn()

function mostra(nomeUtente = "federico") {
    render(
        <Header iconSize={16} nomeUtente={nomeUtente} onLogout={onLogout} onSelectGruppo={vi.fn()} />
    )
}

it("mostra l'iniziale maiuscola del nome utente", () => {
    mostra("federico")
    expect(screen.getByText("F")).toBeTruthy()
})

it("chiama onLogout quando premi Esci", () => {
    mostra()
    fireEvent.click(screen.getByLabelText("Esci"))
    expect(onLogout).toHaveBeenCalledTimes(1)
})

it("il pannello gruppi è chiuso all'inizio", () => {
    mostra()
    expect(screen.queryByText("Crea un gruppo")).toBeNull()
})

it("apre il pannello gruppi cliccando il profilo", () => {
    mostra()
    fireEvent.click(screen.getByLabelText("Profilo"))
    expect(screen.getByText("Crea un gruppo")).toBeTruthy()
})

it("chiude il pannello cliccando fuori", () => {
    mostra()
    fireEvent.click(screen.getByLabelText("Profilo"))
    fireEvent.mouseDown(document.body)
    expect(screen.queryByText("Crea un gruppo")).toBeNull()
})

it("non chiude il pannello cliccando dentro", () => {
    mostra()
    fireEvent.click(screen.getByLabelText("Profilo"))
    fireEvent.mouseDown(screen.getByText("Crea un gruppo"))
    expect(screen.getByText("Crea un gruppo")).toBeTruthy()
})
