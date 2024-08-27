
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";

import { Club } from "../../interfaces";


import Swal from "sweetalert2";
import { ClubService } from "../../services";







interface ClubState {

    activeClub: Club | null;
    clubes: Club[];
    isLoadingClub: boolean;
    total: number;


    startListadoClubes: () => Promise<boolean>,
    startCrearClub: (club: Club) => Promise<boolean>,
    startClubPorID: (id:string) => Promise<boolean>,
    clearActiveClub: () => void,
    startUpdateClub: (club: Club) => Promise<boolean>,
    startClubPorDirector: () => Promise<boolean>,
    startSubirDocumentos: (club: any) => Promise<boolean>,

}




const storeApi: StateCreator<ClubState> = (set) => ({

    activeClub: null,
    clubes: [],
    isLoadingClub: false,
    total: 0,




    clearActiveClub: async() => {
        set({ activeClub: null });
    },




    startListadoClubes: async() => {
        try {
            const data = await ClubService.listadoClubes();
            set({ clubes: data.data, total: data.total });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    
    startCrearClub: async(club: Club) => {
        try {
            const data = await ClubService.createClub(club);
            Swal.fire('Exitoso', 'Club Creado', 'success');
            set( state => ({ 
                clubes: [ data, ...state.clubes ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },
    


    startClubPorID: async(id: string) => {
        try {
            const data = await ClubService.clubPorID(id);
            set({ activeClub: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startClubPorDirector: async() => {
        try {
            set({ isLoadingClub: true });
            const data = await ClubService.clubPorDirector();
            set({ clubes: data.data, isLoadingClub: false });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            set({ isLoadingClub: false });
            return false;
        }
    },



    startUpdateClub: async(club: Club) => {
        try {
            const data = await ClubService.updateClub(club);
            Swal.fire('Exitoso', 'Club Actualizado', 'success');
            set( state => ({ 
                clubes: state.clubes.map( (c) => {
                    if(c.id === data.id){
                        return data
                    }
                    return c
                })
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startSubirDocumentos: async(body) => {
        try {
            const data = await ClubService.subirDocumentos(body);
            set({ activeClub: data });
            Swal.fire('Exitoso', 'Documento Subido', 'success');
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },
    


});






export const useClubStore = create<ClubState>()(
    devtools(
        storeApi
    )
)
