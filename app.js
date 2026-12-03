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

const importe = recibo.meses * recibo.precioCuota;
pintarFicha("#ficha-principal", `Ficha de recibo ${recibo.numero}`, {
    Fecha: recibo.fecha,
    Cliente: recibo.socio.nombre,
    NIF: recibo.socio.nif,
    Proveedor: recibo.emisor.nombre,
    Concepto: recibo.concepto,
    Unidades: recibo.meses,
    "Precio unitario": recibo.precioCuota + " " + configuracion.moneda,
    Importe: importe + " " + configuracion.moneda
});
