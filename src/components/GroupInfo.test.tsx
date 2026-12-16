// @vitest-environment jsdom

import GroupInfo from "./GroupInfo"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

// supabase.from().select().eq() → qui "eq" è l'ultimo anello e restituisce i membri
const { eq } = vi.hoisted(() => ({ eq: vi.fn() }))
vi.mock("../supabase", () => ({
    supabase: { from: () => ({ select: () => ({ eq }) }) },
}))

beforeEach(() => {
    eq.mockResolvedValue({
        data: [{ profiles: { nome: "Marco" } }, { profiles: { nome: "Anna" } }],
    })
})

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

const gruppo = { id: "g1", nome: "Casa", invite_code: "ABC123", created_by: "u1" }
const onClose = vi.fn()
const onLeave = vi.fn()

// disegna il componente e aspetta che i membri siano arrivati
async function mostra(conLeave = true) {
    render(<GroupInfo gruppo={gruppo} onClose={onClose} onLeave={conLeave ? onLeave : null} />)
    await screen.findByText("Membri (2)")
}

it("mostra il nome del gruppo e il codice d'invito", async () => {
    await mostra()
    expect(screen.getByText("Casa")).toBeTruthy()
    expect(screen.getByText("ABC123")).toBeTruthy()
})

it("i nomi dei membri sono nascosti finché non apri l'elenco", async () => {
    await mostra()
    expect(screen.queryByText("Marco")).toBeNull()
})

it("mostra i nomi dei membri cliccando su Membri", async () => {
    await mostra()
    fireEvent.click(screen.getByText("Membri (2)"))
    expect(screen.getByText("Marco")).toBeTruthy()
    expect(screen.getByText("Anna")).toBeTruthy()
})

it("chiama onClose cliccando la X", async () => {
    await mostra()
    fireEvent.click(screen.getByLabelText("Torna alla lista personale"))
    expect(onClose).toHaveBeenCalledTimes(1)
})

it("senza onLeave non mostra Esci dal gruppo", async () => {
    await mostra(false)
    expect(screen.queryByText("Esci dal gruppo")).toBeNull()
})

it("chiama onLeave se confermi", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true)
    await mostra()
    fireEvent.click(screen.getByText("Esci dal gruppo"))
    expect(onLeave).toHaveBeenCalledTimes(1)
})

it("non chiama onLeave se annulli la conferma", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false)
    await mostra()
    fireEvent.click(screen.getByText("Esci dal gruppo"))
    expect(onLeave).not.toHaveBeenCalled()
})
