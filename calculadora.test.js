const {
    sumar,
    restar,
    multiplicar,
    dividir
} = require("./calculadora");

test("debe sumar dos números", () => {
    expect(sumar(5, 3)).toBe(8);
});

test("debe restar dos números", () => {
    expect(restar(5, 3)).toBe(2);
});

test("debe multiplicar dos números", () => {
    expect(multiplicar(5, 3)).toBe(15);
});

test("debe dividir dos números", () => {
    expect(dividir(6, 3)).toBe(2);
});

test("no debe permitir dividir entre cero", () => {
    expect(() => dividir(10, 0)).toThrow();
});