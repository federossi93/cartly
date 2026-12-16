// @vitest-environment jsdom

import HouseholdPanel from "./HouseholdPanel"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"

// rpc = create_household / join_household, select = elenco dei gruppi
const { rpc, select } = vi.hoisted(() => ({ rpc: vi.fn(), select: vi.fn() }))
vi.mock("../supabase", () => ({
    supabase: { rpc, from: () => ({ select }) },
}))

beforeEach(() => {
    rpc.mockResolvedValue({ error: null })
    select.mockResolvedValue({ data: [] })
})

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

const onSelectGruppo = vi.fn()
const casa = { id: "g1", nome: "Casa", invite_code: "ABC123", created_by: "u1" }

function mostra() {
    render(<HouseholdPanel onSelectGruppo={onSelectGruppo} />)
}

// ---- menu ----

it("all'inizio mostra le tre voci del menu", () => {
    mostra()
    expect(screen.getByText("Crea un gruppo")).toBeTruthy()
    expect(screen.getByText("I tuoi gruppi")).toBeTruthy()
    expect(screen.getByText("Unisciti a un gruppo")).toBeTruthy()
})

// ---- crea ----

it("crea: il bottone è disattivato se il nome è vuoto", () => {
    mostra()
    fireEvent.click(screen.getByText("Crea un gruppo"))
    expect((screen.getByText("Crea") as HTMLButtonElement).disabled).toBe(true)
})

it("crea: chiama create_household con il nome senza spazi", async () => {
    mostra()
    fireEvent.click(screen.getByText("Crea un gruppo"))
    fireEvent.change(screen.getByLabelText("Crea nuovo gruppo"), { target: { value: "  Casa  " } })
    fireEvent.click(screen.getByText("Crea"))
    await waitFor(() =>
        expect(rpc).toHaveBeenCalledWith("create_household", { household_name: "Casa" })
    )
})

it("crea: dopo il successo mostra l'elenco gruppi", async () => {
    mostra()
    fireEvent.click(screen.getByText("Crea un gruppo"))
    fireEvent.change(screen.getByLabelText("Crea nuovo gruppo"), { target: { value: "Casa" } })
    fireEvent.click(screen.getByText("Crea"))
    expect(await screen.findByText("Elenco gruppi:")).toBeTruthy()
})

it("crea: se fallisce mostra l'errore e resta nel form", async () => {
    rpc.mockResolvedValue({ error: { message: "ko" } })
    mostra()
    fireEvent.click(screen.getByText("Crea un gruppo"))
    fireEvent.change(screen.getByLabelText("Crea nuovo gruppo"), { target: { value: "Casa" } })
    fireEvent.click(screen.getByText("Crea"))
    expect(await screen.findByText("* Non è stato possibile creare il gruppo")).toBeTruthy()
    expect(screen.queryByText("Elenco gruppi:")).toBeNull()
})

// ---- entra ----

it("entra: chiama join_household con il codice senza spazi", async () => {
    mostra()
    fireEvent.click(screen.getByText("Unisciti a un gruppo"))
    fireEvent.change(screen.getByLabelText("Codice d'invito"), { target: { value: " ABC123 " } })
    fireEvent.click(screen.getByText("Entra"))
    await waitFor(() => expect(rpc).toHaveBeenCalledWith("join_household", { code: "ABC123" }))
})

it("entra: con un codice sbagliato mostra l'errore", async () => {
    rpc.mockResolvedValue({ error: { message: "ko" } })
    mostra()
    fireEvent.click(screen.getByText("Unisciti a un gruppo"))
    fireEvent.change(screen.getByLabelText("Codice d'invito"), { target: { value: "XXXX" } })
    fireEvent.click(screen.getByText("Entra"))
    expect(await screen.findByText("* Codice non valido")).toBeTruthy()
})

// ---- elenco ----

it("elenco: senza gruppi mostra il messaggio", async () => {
    mostra()
    fireEvent.click(screen.getByText("I tuoi gruppi"))
    expect(await screen.findByText("Non hai ancora gruppi")).toBeTruthy()
})

it("elenco: mostra i gruppi e clic su uno chiama onSelectGruppo", async () => {
    select.mockResolvedValue({ data: [casa] })
    mostra()
    fireEvent.click(screen.getByText("I tuoi gruppi"))
    fireEvent.click(await screen.findByText("Casa"))
    expect(onSelectGruppo).toHaveBeenCalledWith(casa)
})

it("Torna al menù riporta alle tre voci", () => {
    mostra()
    fireEvent.click(screen.getByText("Crea un gruppo"))
    fireEvent.click(screen.getByText("Torna al menù"))
    expect(screen.getByText("Unisciti a un gruppo")).toBeTruthy()
})
