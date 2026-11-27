import { iPlataforma } from "../interfaces/iPlataforma.js";

export default class vPlataforma implements iPlataforma {
    private secFormulario: HTMLElement;
    private salidaDetalle: HTMLElement;
    private lblIngresoTotal: HTMLLabelElement;
    private lblEstudiantesDescuento: HTMLLabelElement;
    private lblCapacidadDescargas: HTMLLabelElement;

    constructor() {
        this.secFormulario = document.getElementById("secFormulario") as HTMLElement;
        this.salidaDetalle = document.getElementById("salidaDetalle") as HTMLElement;
        this.lblIngresoTotal = document.getElementById("lblIngresoTotal") as HTMLLabelElement;
        this.lblEstudiantesDescuento = document.getElementById("lblEstudiantesDescuento") as HTMLLabelElement;
        this.lblCapacidadDescargas = document.getElementById("lblCapacidadDescargas") as HTMLLabelElement;
    }

    reportarCobro(correo: string, monto: number, limiteDescargas: number): void {
        this.salidaDetalle.innerHTML += `<p>${correo} paga: $${monto}<br>${correo} -> Límite: ${limiteDescargas} canciones</p>`;
    }

    reportarResumen(totalIngreso: number, cantEstudiantes: number, capacidadTotalDescargas: number): void {
        this.lblIngresoTotal.innerHTML = `$${totalIngreso}`;
        this.lblEstudiantesDescuento.innerHTML = `${cantEstudiantes}`;
        this.lblCapacidadDescargas.innerHTML = `${capacidadTotalDescargas} canciones`;
    }

    mostrarFormulario(): void {
        this.secFormulario.hidden = false;
    }

    ocultarFormulario(): void {
        this.secFormulario.hidden = true;
    }
}
