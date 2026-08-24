const formCalculadora = document.getElementById(
    "formCalculadora"
);

const numero1Input = document.getElementById(
    "numero1"
);

const numero2Input = document.getElementById(
    "numero2"
);

const operacionSelect = document.getElementById(
    "operacion"
);

const resultadoElemento = document.getElementById(
    "resultado"
);

const mensajeElemento = document.getElementById(
    "mensaje"
);

const operacionRealizadaElemento = document.getElementById(
    "operacionRealizada"
);


// Evento principal del formulario

formCalculadora.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // Limpiar mensajes anteriores

        mensajeElemento.textContent = "";


        // Obtener valores

        const numero1 = Number(
            numero1Input.value
        );

        const numero2 = Number(
            numero2Input.value
        );

        const operacion =
            operacionSelect.value;


        try {

            let resultado;

            let simbolo;


            // Determinar operación

            switch (operacion) {

                case "sumar":

                    resultado = sumar(
                        numero1,
                        numero2
                    );

                    simbolo = "+";

                    break;


                case "restar":

                    resultado = restar(
                        numero1,
                        numero2
                    );

                    simbolo = "-";

                    break;


                case "multiplicar":

                    resultado = multiplicar(
                        numero1,
                        numero2
                    );

                    simbolo = "×";

                    break;


                case "dividir":

                    resultado = dividir(
                        numero1,
                        numero2
                    );

                    simbolo = "÷";

                    break;


                default:

                    throw new Error(
                        "Operación no válida"
                    );
            }


            // Mostrar resultado

            resultadoElemento.textContent =
                resultado;


            // Mostrar operación realizada

            operacionRealizadaElemento.textContent =
                `${numero1} ${simbolo} ${numero2} = ${resultado}`;


        } catch (error) {

            // Mostrar error

            resultadoElemento.textContent =
                "Error";


            mensajeElemento.textContent =
                error.message;


            operacionRealizadaElemento.textContent =
                "La operación no pudo realizarse.";
        }

    }
);