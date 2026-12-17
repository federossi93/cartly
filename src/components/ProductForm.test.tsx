// @vitest-environment jsdom

import ProductForm from "./ProductForm"
import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

const onChange = vi.fn()
const onSubmit = vi.fn()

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


it("suggerisce anche senza accenti, e scegliendo riempie il campo e chiude la tendina", () => {
    mostra("caffe")
    expect(screen.queryByText("caffè")).toBeNull()
    fireEvent.change(screen.getByLabelText("Nuovo prodotto"), { target: { value: "caffe " } })
    fireEvent.click(screen.getByText("caffè"))
    expect(onChange).toHaveBeenLastCalledWith("caffè")
    expect(screen.queryByText("caffè")).toBeNull()
    expect(onSubmit).not.toHaveBeenCalled()
})
