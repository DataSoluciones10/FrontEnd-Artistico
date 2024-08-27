
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { InscripcionService } from "../../services";

import Swal from "sweetalert2";






interface InscripcionState {

    activeInscripcion: any | null;
    inscripciones: any[];
    inscripcionExtraordinaria: any[];
    contadorXCategorias: any[];
    isLoadingInscripcion: boolean,
    total: number;


    startCrearInscripcion: (inscripcion: any) => Promise<boolean>,
    clearTodasIncripciones: () => void,
    startTotalInscripciones: (total:number) => void;
    startVerificarInscripciones: (inscripcion: any) => Promise<boolean>,
    startInscripcionExtraordinaria: (inscripcion: any) => Promise<boolean>,
    startContadorXCategoria: (inscripcion: string) => Promise<boolean>,
    startClearInscrionesExtraordinarias: () => void,
}





const storeApi: StateCreator<InscripcionState> = (set) => ({

    activeInscripcion: null,
    inscripciones: [],
    inscripcionExtraordinaria: [],
    contadorXCategorias: [],
    isLoadingInscripcion: false,
    total: 0,



    clearTodasIncripciones: async() => {
        set({ inscripciones: [] });
    },


    startTotalInscripciones: (total:number) => {
        set({ total });
    },


    startClearInscrionesExtraordinarias: async() => {
        set({ inscripcionExtraordinaria: [] });
    },



    startCrearInscripcion: async(inscripcion: any) => {
        try {
            const data = await InscripcionService.createInscripcion(inscripcion);
            Swal.fire('Exitoso', 'Inscripcion Creada', 'success');
            set( state => ({ 
                inscripciones: [ ...state.inscripciones, data ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    


    startVerificarInscripciones: async(inscripcion: any) => {
        try {
            const data = await InscripcionService.verificarInscripcion(inscripcion);
            set({ inscripcionExtraordinaria: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    
    startInscripcionExtraordinaria: async(inscripcion:any) => {
        try {
            const data = await InscripcionService.crearInscripcionExtra(inscripcion);
            Swal.fire('Exitoso', 'Inscripcion Creada', 'success');
            set( state => ({ 
                inscripciones: [ data, ...state.inscripciones ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startContadorXCategoria: async(categoria: string) => {
        try {
            const data = await InscripcionService.listadoXCategoriasTemporada(categoria);
            set({ contadorXCategorias: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },





});



export const useInscripcionStore = create<InscripcionState>()(
    devtools(
        storeApi
    )
)
