// @vitest-environment jsdom

import useGruppoAttivo from "./useGruppoAttivo"
import type { Session } from "@supabase/supabase-js"
import { act, renderHook, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

// supabase.from().select().eq().maybeSingle(): "maybeSingle" è l'ultimo anello
const { maybeSingle } = vi.hoisted(() => ({ maybeSingle: vi.fn() }))
vi.mock("../supabase", () => ({
    supabase: { from: () => ({ select: () => ({ eq: () => ({ maybeSingle }) }) }) },
}))

const sessione = { user: { id: "u1" } } as Session
const casa = { id: "g1", nome: "Casa", invite_code: "ABC123", created_by: "u9" }

beforeEach(() => {
    localStorage.clear()
    maybeSingle.mockResolvedValue({ data: casa, error: null })
})

afterEach(() => {
    vi.clearAllMocks()
})

it("senza un gruppo salvato parte dalla lista personale", async () => {
    const { result } = renderHook(() => useGruppoAttivo(sessione))
    await waitFor(() => expect(result.current.pronto).toBe(true))
    expect(result.current.gruppoAttivo).toBeNull()
    expect(maybeSingle).not.toHaveBeenCalled()
})

it("riapre il gruppo salvato", async () => {
    localStorage.setItem("cartly:gruppo:u1", "g1")
    const { result } = renderHook(() => useGruppoAttivo(sessione))
    await waitFor(() => expect(result.current.gruppoAttivo).toEqual(casa))
    expect(result.current.pronto).toBe(true)
})

it("non è pronto finché non ha finito di cercare il gruppo", () => {
    localStorage.setItem("cartly:gruppo:u1", "g1")
    const { result } = renderHook(() => useGruppoAttivo(sessione))
    expect(result.current.pronto).toBe(false)
})

it("se il gruppo non esiste più, dimentica la scelta", async () => {
    localStorage.setItem("cartly:gruppo:u1", "g1")
    maybeSingle.mockResolvedValue({ data: null, error: null })
    const { result } = renderHook(() => useGruppoAttivo(sessione))
    await waitFor(() => expect(result.current.pronto).toBe(true))
    expect(result.current.gruppoAttivo).toBeNull()
    expect(localStorage.getItem("cartly:gruppo:u1")).toBeNull()
})

it("con un errore di rete tiene la scelta per la prossima volta", async () => {
    localStorage.setItem("cartly:gruppo:u1", "g1")
    maybeSingle.mockResolvedValue({ data: null, error: { message: "offline" } })
    const { result } = renderHook(() => useGruppoAttivo(sessione))
    await waitFor(() => expect(result.current.pronto).toBe(true))
    expect(localStorage.getItem("cartly:gruppo:u1")).toBe("g1")
})

it("scegliere un gruppo ne salva l'id", async () => {
    const { result } = renderHook(() => useGruppoAttivo(sessione))
    await waitFor(() => expect(result.current.pronto).toBe(true))
    act(() => result.current.selezionaGruppo(casa))
    expect(result.current.gruppoAttivo).toEqual(casa)
    expect(localStorage.getItem("cartly:gruppo:u1")).toBe("g1")
})

it("tornare alla lista personale cancella la scelta", async () => {
    localStorage.setItem("cartly:gruppo:u1", "g1")
    const { result } = renderHook(() => useGruppoAttivo(sessione))
    await waitFor(() => expect(result.current.gruppoAttivo).toEqual(casa))
    act(() => result.current.selezionaGruppo(null))
    expect(result.current.gruppoAttivo).toBeNull()
    expect(localStorage.getItem("cartly:gruppo:u1")).toBeNull()
})

it("un altro utente non eredita il gruppo", async () => {
    localStorage.setItem("cartly:gruppo:u1", "g1")
    const altro = { user: { id: "u2" } } as Session
    const { result } = renderHook(() => useGruppoAttivo(altro))
    await waitFor(() => expect(result.current.pronto).toBe(true))
    expect(result.current.gruppoAttivo).toBeNull()
    expect(maybeSingle).not.toHaveBeenCalled()
})

it("al logout non resta nessun gruppo attivo", async () => {
    localStorage.setItem("cartly:gruppo:u1", "g1")
    const { result, rerender } = renderHook(
        ({ s }: { s: Session | null }) => useGruppoAttivo(s),
        { initialProps: { s: sessione as Session | null } },
    )
    await waitFor(() => expect(result.current.gruppoAttivo).toEqual(casa))
    rerender({ s: null })
    expect(result.current.gruppoAttivo).toBeNull()
    // la scelta resta salvata: al prossimo login dello stesso utente si ripristina
    expect(localStorage.getItem("cartly:gruppo:u1")).toBe("g1")
})

it("senza sessione non c'è nessun gruppo e l'hook è pronto", () => {
    const { result } = renderHook(() => useGruppoAttivo(null))
    expect(result.current.gruppoAttivo).toBeNull()
    expect(result.current.pronto).toBe(true)
})
