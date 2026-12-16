import { expect, it } from "vitest";
import { PASSWORD_REGEX } from "./Login";

it("rifiuta una password corta", ()=>{
    expect(PASSWORD_REGEX.test("ab1")).toBe(false)
})

it("rifiuta una password senza numeri", ()=>{
    expect(PASSWORD_REGEX.test("abcdefghilmno")).toBe(false)
})

it("rifiuta una password di soli numeri", ()=>{
    expect(PASSWORD_REGEX.test("123456789")).toBe(false)
})

it("rifiuta una password di 7 caratteri", ()=>{
    expect(PASSWORD_REGEX.test("abcdef1")).toBe(false)
})

it("accetta una password di 8 caratteri con lettere e numeri", ()=>{
    expect(PASSWORD_REGEX.test("abcdefg1")).toBe(true)
})

