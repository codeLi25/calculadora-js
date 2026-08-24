const {
    sumar,
    restar,
    multiplicar,
    dividir
} = require("./calculadora");


test("debe sumar dos números", () => {

    const numero1 = 5;
    const numero2 = 3;

    const resultado = sumar(
        numero1,
        numero2
    );

    console.log(
        `Operación: ${numero1} + ${numero2}`
    );

    console.log(
        `Resultado esperado: 8`
    );

    console.log(
        `Resultado obtenido: ${resultado}`
    );

    expect(resultado).toBe(8);

});


test("debe restar dos números", () => {

    const numero1 = 5;
    const numero2 = 3;

    const resultado = restar(
        numero1,
        numero2
    );

    console.log(
        `Operación: ${numero1} - ${numero2}`
    );

    console.log(
        `Resultado esperado: 2`
    );

    console.log(
        `Resultado obtenido: ${resultado}`
    );

    expect(resultado).toBe(2);

});


test("debe multiplicar dos números", () => {

    const numero1 = 5;
    const numero2 = 3;

    const resultado = multiplicar(
        numero1,
        numero2
    );

    console.log(
        `Operación: ${numero1} × ${numero2}`
    );

    console.log(
        `Resultado esperado: 15`
    );

    console.log(
        `Resultado obtenido: ${resultado}`
    );

    expect(resultado).toBe(15);

});


test("debe dividir dos números", () => {

    const numero1 = 6;
    const numero2 = 3;

    const resultado = dividir(
        numero1,
        numero2
    );

    console.log(
        `Operación: ${numero1} ÷ ${numero2}`
    );

    console.log(
        `Resultado esperado: 2`
    );

    console.log(
        `Resultado obtenido: ${resultado}`
    );

    expect(resultado).toBe(2);

});


test("no debe permitir dividir entre cero", () => {

    const numero1 = 10;
    const numero2 = 0;

    console.log(
        `Operación: ${numero1} ÷ ${numero2}`
    );

    console.log(
        `Resultado esperado: Error`
    );

    expect(() => dividir(
        numero1,
        numero2
    )).toThrow();

});