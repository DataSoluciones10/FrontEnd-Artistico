

import { useCompetenciaStore, useInscripcionClubStore, useInscripcionStore, useTemporadaStore } from "../../store";





export const useCompetencias = () => {

    /* *** Competencias *** */
    const competencias = useCompetenciaStore( state => state.competencias );
    const competencia = useCompetenciaStore( state => state.activeCompetencia );
    const isLoadingCompetencia = useCompetenciaStore( state => state.isLoadingCompetencia );

    const startCompenciaPorID = useCompetenciaStore( state => state.startCompenciaPorID );
    const clearCompetencia = useCompetenciaStore( state => state.clearActiveCompetencia );
    const startUpdateCompetencia = useCompetenciaStore( state => state.startUpdateCompetencia );
    const listadoCompetencias = useCompetenciaStore( state => state.startListadoCompetencias );
    const listadoMisCompetencias = useCompetenciaStore( state => state.startListadoMisCompetencias );
    const crearCompetencia = useCompetenciaStore( state => state.startCrearCompetencia );
    const updateImgPDF = useCompetenciaStore( state => state.startUpdateImgPDF );

    

    /* *** Temporadas *** */
    const temporada = useTemporadaStore( state => state.activeTemporada );
    const temporadas = useTemporadaStore( state => state.temporadas );
    const loadingTemporada = useTemporadaStore( state => state.isLoadingTemporada );
    const total = useTemporadaStore( state => state.total );
    const inscripcionActiva = useTemporadaStore( state => state.inscripcionActiva );

    const crearTemporada = useTemporadaStore( state => state.startCrearTemporada);
    const editarTemporada = useTemporadaStore( state => state.startUpdateTemporada);
    const startListadoXCompetencias = useTemporadaStore( state => state.startListadoXCompetencias );
    const configurarTemporada = useTemporadaStore( state => state.startUpdateSetting );
    const startActiveTemporada = useTemporadaStore( state => state.startTemporadaID );
    const deleteActiveTemporada = useTemporadaStore( state => state.clearActiveTemporada );
    const confirmarTemporada = useTemporadaStore( state => state.startConfirmarTemporada);

    
    // Inscripciones de Deportistas
    const inscripciones = useInscripcionStore( state => state.inscripciones );
    const inscripcionExtraordinaria = useInscripcionStore( state => state.inscripcionExtraordinaria );
    const inscripcion = useInscripcionStore( state => state.activeInscripcion );
    const cargarInscripcion = useInscripcionStore( state => state.isLoadingInscripcion );
    const totalInscripcion = useInscripcionStore( state => state.total );

    const clearTodasIncripciones = useInscripcionStore( state => state.clearTodasIncripciones )
    const crearInscripcion = useInscripcionStore( state => state.startCrearInscripcion );
    const verificarInscripciones =  useInscripcionStore( state => state.startVerificarInscripciones );
    const crearInscripcionExta =  useInscripcionStore( state => state.startInscripcionExtraordinaria );
    const clearInscripcionExtraordinarias = useInscripcionStore( state => state.startClearInscrionesExtraordinarias );
    

    // Inscripciones de Clubes y Escuelas
    const inscripcionesClubes = useInscripcionClubStore( state => state.inscripcionesClub );
    const inscripcionClub = useInscripcionClubStore( state => state.activeInscripcionClub );
    const misInscripcionesClub = useInscripcionClubStore( state => state.misInscripcionesClub );
    const cargarInscripcionClub = useInscripcionClubStore( state => state.isLoadingInscripcionClub );
    const totalInscripcionClub = useInscripcionClubStore( state => state.total );


    const clearTodasIncripcionesClub = useInscripcionClubStore( state => state.clearTodasIncripcionesClub )
    const listadoInscripcionesClub = useInscripcionClubStore( state => state.startInscClubXPatinXTemporada );
    const startMisIncripciones = useInscripcionClubStore( state => state.startMisInscripcionClub );
    const clearIncripcioneClub = useInscripcionClubStore( state => state.clearIncripcioneClub );
    const inscripcionClubXId = useInscripcionClubStore( state => state.startInscripcionClubXId );


    


    return {
        //? Estados
        // Estados Competencia
        competencia,
        competencias,
        isLoadingCompetencia,

        // Estados Temporada
        temporada,
        temporadas,
        loadingTemporada,
        inscripcionActiva,
        total,

        // Estados Inscripcion Deportistas
        inscripciones,
        inscripcion,
        cargarInscripcion,
        totalInscripcion,
        inscripcionExtraordinaria,

        // Estados Inscripcion Entidad
        inscripcionesClubes,
        inscripcionClub,
        cargarInscripcionClub,
        totalInscripcionClub,
        misInscripcionesClub,



        //? Metodos
        // Metodos Competencia
        crearCompetencia,
        startCompenciaPorID,
        clearCompetencia,
        startUpdateCompetencia,
        listadoCompetencias,
        listadoMisCompetencias,
        updateImgPDF,

        // Metodos Temporada
        crearTemporada,
        editarTemporada,
        startListadoXCompetencias,
        configurarTemporada,
        startActiveTemporada,
        deleteActiveTemporada,
        confirmarTemporada,

        // Metodos Inscripciones Deportista
        crearInscripcion,
        clearTodasIncripciones,
        verificarInscripciones,
        crearInscripcionExta,
        clearInscripcionExtraordinarias,

        // Metodos Inscripciones Entidad
        clearTodasIncripcionesClub,
        listadoInscripcionesClub,
        startMisIncripciones,
        clearIncripcioneClub,
        inscripcionClubXId,

    }

}