export interface iPlataforma {
    reportarCobro(correo: string, monto: number, limiteDescargas: number): void;
    reportarResumen(totalIngreso: number, cantEstudiantes: number, capacidadTotalDescargas: number): void;
    mostrarFormulario(): void;
    ocultarFormulario(): void;
}
