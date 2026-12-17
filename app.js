// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio
// =============================================================================
"use strict";

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

const botonRecalcular = document.querySelector("#recalcular");

const configuracion = Object.freeze({
    iva: 0.21,
    moneda: "€"
});

const nombre = "LeGymnasium S.L.U.";
const cif = "B01234567"
const direccion = "Avenida de Andalucía, 36";
const emisor = {nombre, cif, direccion};

const recibo = {
    numero: "F000001-A",
    fecha: "2026-12-02",
    socio: {
        numeroSocio: "12345678",
        nif: "11111111H",
        nombre: "Pepe Jiménez",
        tarifa: "completa"
    },
    emisor,
    concepto: "Cuota mensual",
    meses: 1,
    precioCuota: 30,
    pagado: false
};

console.log("Moneda empleada: " + configuracion.moneda);
console.log("Número de recibo: " + recibo.numero);
console.log(`Información del socio: Número de socio: ${recibo.socio.numeroSocio}; NIF: ${recibo.socio.nif}; Nombre: ${recibo.socio.nombre}; Tarifa: ${recibo.socio.tarifa}`);
console.log(`Información del emisor: Nombre: ${recibo["emisor"]["nombre"]}; CIF: ${recibo["emisor"]["cif"]} Dirección: ${recibo["emisor"]["direccion"]}`);

const campo = "pagado";
console.log("Recibo pagado? " + recibo[campo]);
console.log("Recibo pagado? " + recibo.campo);

// configuracion.iva = 10;
recibo.numero = "F000010-G";
delete recibo.pagado;
recibo.socio.email = "sociodelgimnasio@correo.es";
recibo.pagado = false;

const alias = recibo;
if (recibo === alias)
    console.log("alias hace referencia al mismo objeto que recibo.");
else 
    console.log("alias es un objeto con una dirección distinta a recibo.");
/*
 * La copia del objeto recibo con el operador ... solamente copias las propiedades
 * del primer nivel del objeto recibo, como número, fecha, concepto, meses, etc.
 * Las propiedades que se encuentran dentro de los objetos internos a recibo, como
 * las de socio o emisor, no se copian realmente, ya que los objetos anidados
 * tienen la misma referencia que en el recibo original.
 */
const copiaSuperficial = {...recibo};

console.log("Es la propiedad socio igual en la copia superficial que en el recibo original?");
console.log(copiaSuperficial.socio === recibo.socio);

const duplicado = structuredClone(recibo);
duplicado.numero = "F-000003-C";
duplicado.meses = 3;
duplicado.socio.nombre = "Paula Ramírez";
duplicado.socio.tarifa = "mañanas";
duplicado.socio.ciudad = "Jaén";

console.log("Es la propiedad socio igual en en duplicado que en el recibo original?");
console.log(duplicado.socio === recibo.socio);

const operaciones = {
    calcularBase() {
        return this.meses * this.precioCuota;
    },

    calcularDescuento() {
        if (this.socio.tarifa === "mañanas") {
            return this.calcularBase() * 0.10;
        } else {
            return 0;
        }
    },

    calcularIva() {
        return this.calcularBase() * configuracion.iva;
    },

    calcularTotal() {
        return (this.calcularBase() - this.calcularDescuento()) + this.calcularIva();
    }
};

recibo.socio.domiciliacion = {};
recibo.socio.domiciliacion.iban = "Pago por tarjeta";

recibo.calcularBase = operaciones.calcularBase;
recibo.calcularIva = operaciones.calcularIva;
recibo.calcularDescuento = operaciones.calcularDescuento;
recibo.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularDescuento = operaciones.calcularDescuento;
duplicado.calcularTotal = operaciones.calcularTotal;

function pintarFacturas() {
    pintarFicha("#ficha-principal", `Ficha de recibo ${recibo.numero}`, {
        Fecha: recibo.fecha,
        Cliente: recibo.socio.nombre,
        NIF: recibo.socio.nif,
        Tarifa: recibo.socio.tarifa,
        "Ciudad envío": recibo.socio?.ciudad ?? "Sin indicar",
        Teléfono: recibo.socio?.telefono ?? "Sin indicar",
        Domiciliación: recibo.socio.domiciliacion?.iban ?? "Pago en recepción",
        Proveedor: recibo.emisor.nombre,
        Concepto: recibo.concepto,
        Meses: recibo.meses,
        "Precio unitario": recibo.precioCuota + " " + configuracion.moneda,
        Base: recibo.calcularBase() + " " + configuracion.moneda,
        IVA: recibo.calcularIva() + " " + configuracion.moneda,
        Total: recibo.calcularTotal() + " " + configuracion.moneda
    });

    pintarFicha("#oferta", `Recibo duplicado ${duplicado.numero}`, {
        Fecha: duplicado.fecha,
        Cliente: duplicado.socio.nombre,
        NIF: duplicado.socio.nif,
        Tarifa: duplicado.socio.tarifa,
        "Ciudad envío": duplicado.socio?.ciudad ?? "Sin indicar",
        Teléfono: duplicado.socio?.telefono ?? "Sin indicar",
        Domiciliación: duplicado.socio.domiciliacion?.iban ?? "Pago en recepción",
        Proveedor: duplicado.emisor.nombre,
        Concepto: duplicado.concepto,
        Meses: duplicado.meses,
        "Precio unitario": duplicado.precioCuota + " " + configuracion.moneda,
        Base: duplicado.calcularBase() + " " + configuracion.moneda,
        IVA: duplicado.calcularIva() + " " + configuracion.moneda,
        Total: duplicado.calcularTotal() + " " + configuracion.moneda
    });
}
pintarFacturas();

botonRecalcular.addEventListener('click', () => {
    // Añadir una unidad al recibo original
    recibo.meses += 1;
    pintarFacturas();
    mostrarEstado("Facturas recalculadas.");
});
/* 
 * Esta versión, pasando el valor del método calcularTotal de recibo
 * en lugar de definir una función flecha que llame al método desde recibo,
 * no funciona correctamente porque el this dentro del método no haría
 * referencia a las propiedades del objeto recibo, sino a las del
 * botonRecalcular, ya que se está llamando desde el mismo y no
 * desde el objeto recibo.
 * 
 * botonRecalcular.addEventListener('click', recibo.calcularTotal);
 */

/* Intentar leer una propiedad dentro de un objeto no definido
 * (cliente en este caso) nos produciría un TypeError.
 * console.log(recibo.cliente.numero);
 */
recibo.calcularTarifa?.();
