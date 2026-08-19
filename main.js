//SImulador de banco (transferencia e ingreso porque no se me ocurre nada más xD)
let fondos = 0; //se explica solo che
let usuarioInput; //para elegir la operación nada más

do {
    usuarioInput = prompt(
        "Fondos actuales disponibles: $" + fondos + "\n\n" +
        "¿Qué operación desea realizar?\n1- Ingresar\n2- Transferir\n3- Salir"
    );

    if (usuarioInput === null) { // sería null si cancela (evita que se repita si cancela, es como salir con 3)
        usuarioInput = "3";
        continue;
    }

    switch (usuarioInput) {
        case "1":
            let montoIngreso;
            do {
                montoIngreso = parseFloat(prompt("Dinero a ingresar: $"));
                if (Number.isNaN(montoIngreso) || montoIngreso <= 0) {
                    alert("Por favor, ingrese un monto válido mayor a 0.");
                }
            } while (Number.isNaN(montoIngreso) || montoIngreso <= 0);

            fondos += montoIngreso;
            alert("Has ingresado: $" + montoIngreso + "\nNuevos fondos: $" + fondos);
            break;

        case "2":
            let montoTransferencia;
            do {
                montoTransferencia = parseFloat(prompt("Dinero a transferir: $"));
                if (Number.isNaN(montoTransferencia) || montoTransferencia <= 0) {
                    alert("Por favor, ingrese un monto válido mayor a 0.");
                }
            } while (Number.isNaN(montoTransferencia) || montoTransferencia <= 0);

            if (montoTransferencia <= fondos) {
                fondos -= montoTransferencia;
                alert("Transferencia exitosa. \nNuevos fondos: $" + fondos);
            } else {
                alert("No tenés fondos suficientes para esta transferencia.");
            }
            break;

        case "3":
            alert("¡Gracias por ser usuario de nuestro banco!");
            break;

        default:
            alert("Opción inválida. Por favor, elija una opción válida");
            break;
    }
} while (usuarioInput !== "3");
