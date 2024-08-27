
import { usePruebasStore } from "../../store";






export const usePruebas = () => {

    const activePrueba = usePruebasStore( state => state.activePrueba );
    const pruebasDeportista = usePruebasStore( state => state.pruebasDeportista );
    const pruebasEntidad = usePruebasStore( state => state.pruebasEntidad );
    const isLoadingPruebas = usePruebasStore( state => state.isLoadingPruebas );

    const crearPrueba = usePruebasStore( state => state.startCrearPrueba );
    const listadoPruebasFiltros = usePruebasStore( state => state.startListadoPruebasXFiltros );
    const listadoPruebasXArbitro = usePruebasStore( state => state.startListadoPruebasXArbitro );
    const clearActiveListPruebas = usePruebasStore( state => state.clearActiveListPruebas );
    const clearActivePrueba = usePruebasStore( state => state.clearActivePrueba );
    const startPruebaID = usePruebasStore( state => state.startPruebaID );
    const startActualizarPrueba = usePruebasStore( state => state.startActualizarPrueba );
    const startEliminarPrueba = usePruebasStore( state => state.startEliminarPrueba );



    

    return {
        activePrueba,
        pruebasDeportista,
        pruebasEntidad,
        isLoadingPruebas,

        clearActivePrueba,
        startPruebaID,
        crearPrueba,
        listadoPruebasFiltros,
        listadoPruebasXArbitro,
        clearActiveListPruebas,
        startActualizarPrueba,
        startEliminarPrueba,
    }


}





