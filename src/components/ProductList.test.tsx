// @vitest-environment jsdom

import ProductList from "./ProductList";
import {afterEach, expect, it, vi} from "vitest"
import {cleanup, render, screen, fireEvent} from "@testing-library/react"

afterEach(()=>{
    cleanup()
    vi.clearAllMocks()
})

const pane = {id:"1", name:"pane", done: false, household_id: null, profiles: {nome: "federico"}}

const removeProduct = vi.fn()
const removeAllProduct = vi.fn()
const toggleProduct = vi.fn()

it("mostra il nome del prodotto", () => {
    render(
    <ProductList
    toBuy={[pane]} 
    bought={[]} 
    toggleProduct={vi.fn()} 
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />)
    expect(screen.getByText("pane")).toBeTruthy()
})

it("mostra il nome del autore", () => {
    render(
    <ProductList
    toBuy={[pane]} 
    bought={[]} 
    toggleProduct={vi.fn()} 
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={true}
    />)
    expect(screen.getByText("Aggiunto da: federico")).toBeTruthy()
})

it("non mostra il nome dell' autore", () => { 
    render(
    <ProductList
    toBuy={[pane]} 
    bought={[]} 
    toggleProduct={vi.fn()} 
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />)
    expect(screen.queryByText("Aggiunto da: federico")).toBeNull()
})

it("rimozione prodotto",()=>{
    render(
    <ProductList
    toBuy={[pane]} 
    bought={[]} 
    toggleProduct={vi.fn()} 
    removeProduct={removeProduct}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />)
    fireEvent.click(screen.getByLabelText("Elimina pane"))
    expect(removeProduct).toHaveBeenCalledWith("1")
})

it("toggle prodotto",()=>{
    render(
    <ProductList
    toBuy={[pane]} 
    bought={[]} 
    toggleProduct={toggleProduct} 
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />)
    fireEvent.click(screen.getByLabelText("Toggle pane"))
    expect(toggleProduct).toHaveBeenCalledWith("1")
})

it("aggiungere un prodotto mostra il pulsante elimina tutto",()=>{
    render(
    <ProductList
    toBuy={[]} 
    bought={[pane]} 
    toggleProduct={vi.fn()} 
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />
    )
    expect(screen.getByText("Elimina tutto")).toBeTruthy()
})

it("pulsante elimina tutto nascosto",()=>{
    render(
    <ProductList
    toBuy={[]} 
    bought={[]} 
    toggleProduct={vi.fn()} 
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />
    )
    expect(screen.queryByText("Elimina tutto")).toBeNull()
})

it("elimina tutti i prodotti",() => {
    render(
    <ProductList
    toBuy={[]} 
    bought={[pane]} 
    toggleProduct={vi.fn()} 
    removeProduct={vi.fn()}
    removeAllProduct={removeAllProduct}
    iconSize={16}
    mostraAutore={false}
    />
    )
    fireEvent.click(screen.getByLabelText("Elimina i prodotti"))
    expect(removeAllProduct).toHaveBeenCalled()
})
it("mostra l'autore anche per i prodotti comprati", () => {
    render(
    <ProductList
    toBuy={[]}
    bought={[pane]}
    toggleProduct={vi.fn()}
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={true}
    />
    )
    expect(screen.getByText("Aggiunto da: federico")).toBeTruthy()
})

it("toggle di un prodotto comprato chiama toggleProduct", () => {
    render(
    <ProductList
    toBuy={[]}
    bought={[pane]}
    toggleProduct={toggleProduct}
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />
    )
    fireEvent.click(screen.getByLabelText("Toggle pane"))
    expect(toggleProduct).toHaveBeenCalledWith("1")
})

it("con la lista vuota mostra il messaggio e non il bottone Elimina tutto", () => {
    render(
    <ProductList
    toBuy={[]}
    bought={[]}
    toggleProduct={vi.fn()}
    removeProduct={vi.fn()}
    removeAllProduct={vi.fn()}
    iconSize={16}
    mostraAutore={false}
    />
    )
    expect(screen.getByText("La lista è vuota")).toBeTruthy()
    expect(screen.queryByText("Elimina tutto")).toBeNull()
})
