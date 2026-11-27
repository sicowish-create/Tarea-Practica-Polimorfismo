import {mSuscripcion} from "./mSuscripcion.js";

export default class mPlanDuo extends mSuscripcion {
    constructor(correo: string) {
        super(correo);
    }

    override montoPagar(): number {
        return this.tarifaBase() + 3;
    }

    override limiteDescargas(): number {
        return super.limiteDescargas() + 700;
    }
}
