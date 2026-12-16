// @vitest-environment jsdom

import Toast from "./Toast"
import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

const onClose = vi.fn()

it("mostra il messaggio come avviso", () => {
    render(<Toast messaggio="Non è stato possibile aggiungere il prodotto" onClose={onClose} />)
    expect(screen.getByRole("alert").textContent).toBe("Non è stato possibile aggiungere il prodotto")
})

it("chiama onClose quando lo tocchi", () => {
    render(<Toast messaggio="Errore" onClose={onClose} />)
    fireEvent.click(screen.getByRole("alert"))
    expect(onClose).toHaveBeenCalledTimes(1)
})
