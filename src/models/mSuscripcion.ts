export abstract class mSuscripcion {
    private _correo: string;

    constructor(correo: string) {
        this._correo = correo;
    }

    set correo(correo: string) {
        this._correo = correo;
    }

    get correo(): string {
        return this._correo;
    }

    tarifaBase(): number {
        return 6;
    }

    limiteDescargas(): number {
        return 500;
    }

    abstract montoPagar(): number
}
