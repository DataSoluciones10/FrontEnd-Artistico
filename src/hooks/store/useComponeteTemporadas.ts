
import { useAbonosEntidadStore, useCategoriasTemporadaStore, useHistorialNumeroStore } from "../../store";





export const useComponeteTemporadas = () => {
    

    // Historial de Numeros
    const isLoadingHistorialNumero = useHistorialNumeroStore( store => store.isLoadingHistorialNumero );
    const activeNumero = useHistorialNumeroStore( store => store.activeNumero );

    const generarNumeracionTem = useHistorialNumeroStore( state => state.startGenerarNumeracion );
    const cambiarNumeroDeportista = useHistorialNumeroStore( state => state.startActualizarNumero );
    const clearActiveNumero = useHistorialNumeroStore( state => state.startClearActiveNumero );
    const numeroHistoricoID = useHistorialNumeroStore( state => state.startNumeroXDeportista );
    
    
    // Abonos de Entidades
    const activeAbonoEntidad = useAbonosEntidadStore( state => state.activeAbonoEntidad );
    const abonosEntidades = useAbonosEntidadStore( state => state.abonosEntidades );
    const deudaEntidades = useAbonosEntidadStore( state => state.deudaEntidades );
    const abonosTotales = useAbonosEntidadStore( state => state.abonosTotales );
    const isLoadingAbonosEntidad = useAbonosEntidadStore( state => state.isLoadingAbonosEntidad );
    const totalAbonoEntidad = useAbonosEntidadStore( state => state.totalAbonoEntidad );

    const limpiarListaAbonos = useAbonosEntidadStore( state => state.clearListadoAbonosEntidad );
    const abonosXEntidades = useAbonosEntidadStore( state => state.startListadoAbonosEntidades );
    const crearAbonoEntidad = useAbonosEntidadStore( state => state.startCrearAbonosEntidad );
    const eliminarAbonoEntidad = useAbonosEntidadStore( state => state.startDeleteAbonoEntidad );
    const listadoPagosTotales = useAbonosEntidadStore( state => state.startAbonosTotales );

    
    // Categoria de Temporadas
    const categoriasTemporada = useCategoriasTemporadaStore( state => state.categoriasTemporada );
    const categoriaTem = useCategoriasTemporadaStore( state => state.activeCategoriaTemporada );
    const isLoadingCategoriaTemporada = useCategoriasTemporadaStore( state => state.isLoadingCategoriaTemporada );
    
    const categoriTemporadaXId = useCategoriasTemporadaStore( state => state.startCategoriasXID );
    const activeClearCategoria = useCategoriasTemporadaStore( state => state.startCategoriasClearActive);
    const activeTipoPatin = useCategoriasTemporadaStore( state => state.startActiveTipoPatin);
    const listadoCategoriaTemporada = useCategoriasTemporadaStore( state => state.startCategoriasXTemporada );
    const cerrarFase = useCategoriasTemporadaStore( state => state.startCerrarFaseXPatin);
    const actualizarXNumeracionCategoria = useCategoriasTemporadaStore( state => state.actualizarCategoriaXNumeracion );
    const activarPrueba = useCategoriasTemporadaStore( state => state.startActivarPrueba );
    const categoriXArbitros = useCategoriasTemporadaStore( state => state.startCategoriasXArbitro );
    const actualizarCategoriaTemporada = useCategoriasTemporadaStore( state => state.actualizarCategoriaTemporada );


    
    
    

    return {
        //? Estados
        // Historial_Numero
        isLoadingHistorialNumero,
        activeNumero,

        // Abonos Entidad
        activeAbonoEntidad,
        abonosEntidades,
        deudaEntidades,
        abonosTotales,
        isLoadingAbonosEntidad,
        totalAbonoEntidad,
        clearActiveNumero,

        // Categoria Temporada
        categoriasTemporada,
        isLoadingCategoriaTemporada,
        categoriaTem,

        //? Metodos
        // Historial_Numeros
        generarNumeracionTem,
        cambiarNumeroDeportista,
        numeroHistoricoID,

        // Metodos Abonos Por Club a Temporada
        limpiarListaAbonos,
        abonosXEntidades,
        crearAbonoEntidad,
        eliminarAbonoEntidad,
        listadoPagosTotales,
        
        // Metodos Categorias X Temporada
        listadoCategoriaTemporada,
        activeTipoPatin,
        cerrarFase,
        actualizarXNumeracionCategoria,
        categoriTemporadaXId,
        activeClearCategoria,
        activarPrueba,
        categoriXArbitros,
        actualizarCategoriaTemporada,
    }


}





