import {mSuscripcion} from "./mSuscripcion.js";
import mPlanEstudiante from "./mPlanEstudiante.js";

export default class mPlataforma {
    private _acIngresoTotal: number;
    private _cntEstudiantesVigentes: number;
    private _acCapacidadDescargas: number;

    constructor() {
        this._acIngresoTotal = 0;
        this._cntEstudiantesVigentes = 0;
        this._acCapacidadDescargas = 0;
    }

    set acIngresoTotal(acIngresoTotal: number) {
        this._acIngresoTotal = acIngresoTotal;
    }

    get acIngresoTotal(): number {
        return this._acIngresoTotal;
    }

    set cntEstudiantesVigentes(cntEstudiantesVigentes: number) {
        this._cntEstudiantesVigentes = cntEstudiantesVigentes;
    }

    get cntEstudiantesVigentes(): number {
        return this._cntEstudiantesVigentes;
    }

    set acCapacidadDescargas(acCapacidadDescargas: number) {
        this._acCapacidadDescargas = acCapacidadDescargas;
    }

    get acCapacidadDescargas(): number {
        return this._acCapacidadDescargas;
    }

    procesarSuscripciones(s: mSuscripcion): void {
        this._acIngresoTotal += s.montoPagar();
        this._acCapacidadDescargas += s.limiteDescargas();
        if (s instanceof mPlanEstudiante && s.carnetVigente) {
            this._cntEstudiantesVigentes++;
        }
    }

    ingresoTotal(): number {
        return this._acIngresoTotal;
    }

    cantEstudiantesVigentes(): number {
        return this._cntEstudiantesVigentes;
    }

    capacidadTotalDescargas(): number {
        return this._acCapacidadDescargas;
    }
}
