import mPlataforma from "../models/mPlataforma.js";
import {mSuscripcion} from "../models/mSuscripcion.js";
import mPlanEstudiante from "../models/mPlanEstudiante.js";
import mPlanDuo from "../models/mPlanDuo.js";
import { iPlataforma } from "../interfaces/iPlataforma.js";
import vPlataforma from "../views/vPlataforma.js";

export default class cPlataforma {
    private mPlataforma: mPlataforma;
    private vPlataforma: iPlataforma;

    constructor(vista: iPlataforma) {
        this.mPlataforma = new mPlataforma();
        this.vPlataforma = vista;
        this.iniciar();
    }

    procesarSuscripcion(s: mSuscripcion): void {
        this.mPlataforma.procesarSuscripciones(s);
        this.vPlataforma.reportarCobro(s.correo, s.montoPagar(), s.limiteDescargas());
        this.vPlataforma.reportarResumen(
            this.mPlataforma.ingresoTotal(),
            this.mPlataforma.cantEstudiantesVigentes(),
            this.mPlataforma.capacidadTotalDescargas()
        );
    }

    iniciar(): void {
        const btNuevaSuscripcion = document.getElementById("btNuevaSuscripcion") as HTMLButtonElement;
        const btCancelar = document.getElementById("btCancelar") as HTMLButtonElement;
        const form = document.getElementById("formSuscripcion") as HTMLFormElement;
        const selTipo = document.getElementById("selTipo") as HTMLSelectElement;
        const divVigente = document.getElementById("divVigente") as HTMLElement;

        if (btNuevaSuscripcion) {
            btNuevaSuscripcion.onclick = () => this.vPlataforma.mostrarFormulario();
        }

        if (btCancelar) {
            btCancelar.onclick = () => this.vPlataforma.ocultarFormulario();
        }

        if (selTipo && divVigente) {
            selTipo.onchange = () => {
                divVigente.style.display = selTipo.value === "Estudiante" ? "block" : "none";
            };
        }

        if (form) {
            form.onsubmit = (e) => {
                e.preventDefault();
                const inCorreo = document.getElementById("inCorreo") as HTMLInputElement;
                const chkVigente = document.getElementById("chkVigente") as HTMLInputElement;

                let s: mSuscripcion;
                if (selTipo.value === "Estudiante") {
                    s = new mPlanEstudiante(inCorreo.value.trim(), chkVigente.checked);
                } else {
                    s = new mPlanDuo(inCorreo.value.trim());
                }

                this.procesarSuscripcion(s);
                this.vPlataforma.ocultarFormulario();

                inCorreo.value = "";
                chkVigente.checked = false;
            };
        }
    }
}

const vista = new vPlataforma();
new cPlataforma(vista);
