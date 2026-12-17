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
    // jsdom non implementa showModal
    HTMLDialogElement.prototype.showModal = function () {
        this.open = true
    }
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
const onDelete = vi.fn()

// disegna il componente e aspetta che i membri siano arrivati
async function mostra(conLeave = true) {
    render(<GroupInfo gruppo={gruppo} onClose={onClose} onLeave={conLeave ? onLeave : null} onDelete={conLeave ? null : onDelete} />)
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

it("il partecipante non vede Elimina gruppo", async () => {
    await mostra()
    expect(screen.queryByText("Elimina gruppo")).toBeNull()
})

it.each([
    { bottone: "Elimina gruppo", conferma: "Elimina", leave: false, azione: onDelete },
    { bottone: "Esci dal gruppo", conferma: "Esci", leave: true, azione: onLeave },
])("$bottone: agisce solo dopo la conferma nel modale", async ({ bottone, conferma, leave, azione }) => {
    await mostra(leave)
    fireEvent.click(screen.getByText(bottone))
    expect(azione).not.toHaveBeenCalled()

    fireEvent.click(screen.getByText("Annulla"))
    expect(screen.queryByRole("dialog")).toBeNull()
    expect(azione).not.toHaveBeenCalled()

    fireEvent.click(screen.getByText(bottone))
    fireEvent.click(screen.getByText(conferma))
    expect(azione).toHaveBeenCalledTimes(1)
})
