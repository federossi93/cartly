// @vitest-environment jsdom

import ProductForm from "./ProductForm"
import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
    localStorage.clear()
})

const onChange = vi.fn()
const onSubmit = vi.fn(async () => true)

function mostra(value = "") {
    render(
        <ProductForm value={value} onChange={onChange} onSubmit={onSubmit} iconSize={16} />
    )
}

it("mostra nel campo il valore ricevuto", () => {
    mostra("latte")
    const campo = screen.getByLabelText("Nuovo prodotto") as HTMLInputElement
    expect(campo.value).toBe("latte")
})

it("chiama onChange con il testo scritto", () => {
    mostra()
    fireEvent.change(screen.getByLabelText("Nuovo prodotto"), { target: { value: "pane" } })
    expect(onChange).toHaveBeenCalledWith("pane")
})

it("chiama onSubmit quando premi Aggiungi", () => {
    mostra("pane")
    fireEvent.click(screen.getByLabelText("Aggiungi"))
    expect(onSubmit).toHaveBeenCalledTimes(1)
})


it("suggerisce anche senza accenti, e toccando il suggerimento lo aggiunge", () => {
    mostra("caffe")
    expect(screen.queryByText("Caffè")).toBeNull()
    fireEvent.change(screen.getByLabelText("Nuovo prodotto"), { target: { value: "caffe " } })
    fireEvent.click(screen.getByText("Caffè"))
    expect(onSubmit).toHaveBeenCalledWith("Caffè")
    expect(screen.queryByText("Caffè")).toBeNull()
})

it("salva una parola nuova con la maiuscola e la elimina con la x", async () => {
    mostra("nutel")
    fireEvent.click(screen.getByLabelText("Aggiungi"))
    await waitFor(() => expect(localStorage.getItem("cartly:suggerimenti")).toBe('["Nutel"]'))
    fireEvent.change(screen.getByLabelText("Nuovo prodotto"), { target: { value: "nutel " } })
    fireEvent.click(screen.getByLabelText("Elimina il suggerimento Nutel"))
    expect(screen.queryByText("Nutel")).toBeNull()
    expect(localStorage.getItem("cartly:suggerimenti")).toBe("[]")
})

it("non salva la parola se l'inserimento fallisce", async () => {
    onSubmit.mockResolvedValueOnce(false)
    mostra("nutel")
    fireEvent.click(screen.getByLabelText("Aggiungi"))
    await new Promise((r) => setTimeout(r))
    expect(localStorage.getItem("cartly:suggerimenti")).toBeNull()
})
