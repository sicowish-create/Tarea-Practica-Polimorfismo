import {mSuscripcion} from "./mSuscripcion.js";

export default class mPlanEstudiante extends mSuscripcion {
    private _carnetVigente: boolean;

    constructor(correo: string, carnetVigente: boolean) {
        super(correo);
        this._carnetVigente = carnetVigente;
    }

    set carnetVigente(carnetVigente: boolean) {
        this._carnetVigente = carnetVigente;
    }

    get carnetVigente(): boolean {
        return this._carnetVigente;
    }

    override montoPagar(): number {
        if (this._carnetVigente) {
            return this.tarifaBase() * 0.5;
        }
        return this.tarifaBase();
    }

    override limiteDescargas(): number {
        if (this._carnetVigente) {
            return super.limiteDescargas() * 2;
        }
        return super.limiteDescargas();
    }
}
