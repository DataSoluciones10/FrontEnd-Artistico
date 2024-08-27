
import { useClubStore } from "../../store";





export const useClubes = () => {

    const activeClub = useClubStore( state => state.activeClub );
    const clubes = useClubStore( state => state.clubes );
    const total = useClubStore( state => state.total );
    const isLoadingClub = useClubStore( store => store.isLoadingClub );

    const crearClub = useClubStore( state => state.startCrearClub );
    const listadoClubes = useClubStore( state => state.startListadoClubes );
    const startActiveClub = useClubStore( state => state.startClubPorID );
    const clearActiveClub = useClubStore( state => state.clearActiveClub );
    const startUpdateClub = useClubStore( state => state.startUpdateClub );
    const startClubPorDirector =useClubStore( state => state.startClubPorDirector ); 
    const startSubirDocumentos =useClubStore( state => state.startSubirDocumentos ); 


    





    return {
        activeClub,
        clubes,
        isLoadingClub,
        total,

        crearClub,
        listadoClubes,
        startActiveClub,
        startClubPorDirector,
        clearActiveClub,
        startUpdateClub,
        startSubirDocumentos,
    }


}





