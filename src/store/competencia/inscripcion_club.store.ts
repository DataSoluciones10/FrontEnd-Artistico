
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { InscripcionClubService } from "../../services";

import Swal from "sweetalert2";






interface InscripcionClubState {

    activeInscripcionClub: any | null;
    inscripcionesClub: any[];
    misInscripcionesClub: any[];
    isLoadingInscripcionClub: boolean,
    total: number;


    startInscripcionClubXId: (id:string) => Promise<boolean>,
    startInscClubXPatinXTemporada: (id:string) => Promise<boolean>,
    clearTodasIncripcionesClub: () => void,
    clearIncripcioneClub: () => void,
    startMisInscripcionClub: () => Promise<boolean>,

}



const storeApi: StateCreator<InscripcionClubState> = (set) => ({

    activeInscripcionClub: null,
    inscripcionesClub: [],
    misInscripcionesClub: [],
    isLoadingInscripcionClub: false,
    total: 0,



    clearTodasIncripcionesClub: async() => {
        set({ inscripcionesClub: [] });
    },



    clearIncripcioneClub: async() => {
        set({ activeInscripcionClub: null });
    },



    startInscripcionClubXId: async(id) => {
        try {
            const data = await InscripcionClubService.incripcionesXClubXId(id);
            set({ activeInscripcionClub: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startInscClubXPatinXTemporada: async(id) => {
        set({ isLoadingInscripcionClub: true });
        try {
            const data = await InscripcionClubService.listadoClubXTemporadaXPatin(id);
            set({ inscripcionesClub: data, isLoadingInscripcionClub: false });
            return true;
        } catch (error:any) {
            set({ isLoadingInscripcionClub: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    
    startMisInscripcionClub: async() => {
        try {
            set({ isLoadingInscripcionClub: true });
            const data = await InscripcionClubService.misIncripciones();
            set({ misInscripcionesClub: data, isLoadingInscripcionClub: false});
            return true;
        } catch (error:any) {
            set({ isLoadingInscripcionClub: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    // startInscripcionXClub: async(id) => {
    //     try {
    //         useInscripcionStore.setState({ isLoadingInscripcion: true });
    //         const data = await InscripcionClubService.incripcionesXClub(id);
    //         useInscripcionStore.setState({ inscripciones: data, isLoadingInscripcion: false })
    //         return true;
    //     } catch (error:any) {
    //         set({ isLoadingInscripcionClub: false });
    //         Swal.fire('Error', error.message, 'error');
    //         return false;
    //     }
    // },




});





export const useInscripcionClubStore = create<InscripcionClubState>()(
    devtools(
        storeApi
    )
)
