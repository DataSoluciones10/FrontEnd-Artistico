
import { useArbitrosStore, useDeportistaStore, useProfesoresStore, useUsuariosStore } from "../../store";





export const useUsuarios = () => {


    // Usuarios
    const usuario = useUsuariosStore( state => state.activeUsuario );
    const isLoadingUsuario = useUsuariosStore( state => state.isLoadingUsuario );
    const usuarios = useUsuariosStore( state => state.usuarios );
    const total = useUsuariosStore( state => state.total );
    // Metodos   
    const listadoUsuarios = useUsuariosStore( state => state.startListadoUsuarios );
    const crearUsuario = useUsuariosStore( state => state.startCrearUsuario );
    const startUsuarioPorID = useUsuariosStore( state => state.startUsuarioPorID );
    const infoActiveUsuario = useUsuariosStore( state => state.infoActiveUsuario );
    const updateUsuario = useUsuariosStore( state => state.startUpdateUsuario );
    const clearListUser = useUsuariosStore( state => state.clearListUser );
    const startListUserTipo = useUsuariosStore( state => state.startListUserTipo );


    
    // Profesores
    const profesores = useProfesoresStore( state => state.profesores );
    const isLoadingProfesor = useProfesoresStore( state => state.isLoadingProfesor );
    // Metodos
    const crearProfesores = useProfesoresStore( state => state.startCrearProfesor );
    const actualizarProfesor = useProfesoresStore( state => state.startUpdateProfesor );
    const misProfesores = useProfesoresStore( state => state.startMisProfesores );
    const adminAndProfesores = useProfesoresStore( state => state.adminAndProfesores );


    // Deportistas
    const deportistas = useDeportistaStore( state => state.deportistas );
    const totalD = useDeportistaStore( state => state.total );
    const isLoadingDeportista = useDeportistaStore( state => state.isLoadingDeportista );
    // Metodos
    const startCrearDeportista = useDeportistaStore( state => state.startCrearDeportista );
    const startDeportistaPorID = useDeportistaStore( state => state.startDeportistaPorID );
    const clearActiveDeportista = useDeportistaStore( state => state.clearActiveDeportista );
    const deportista = useDeportistaStore( state => state.activeDeportista );
    const updateDeportista = useDeportistaStore( state => state.startUpdateDeportista );



    // Arbitros
    const activeArbitro = useArbitrosStore( state => state.activeArbitro );
    const arbitros = useArbitrosStore( state => state.arbitros );
    const isLoadingArbitro = useArbitrosStore( state => state.isLoadingArbitro );
    // Metodos
    const crearArbitro = useArbitrosStore( state => state.startCrearArbitro );
    const listadoArbitros = useArbitrosStore( state => state.startMisArbitros );
    const editarArbitro = useArbitrosStore( state => state.startUpdateArbitro );
    const updateArrayArbitros = useArbitrosStore( state => state.startUpdateArrayArbitros);




    return {
        // Usuarios
        usuario,
        usuarios,
        isLoadingUsuario,
        total,
        // Metodos
        crearUsuario,
        startUsuarioPorID,
        infoActiveUsuario,
        updateUsuario,
        listadoUsuarios,
        clearListUser,
        startListUserTipo,


        // Profesores
        profesores,
        isLoadingProfesor,
        // Metodos
        crearProfesores,
        misProfesores,
        adminAndProfesores,
        actualizarProfesor,

        
        // Deportistas
        deportistas,
        totalD,
        deportista,
        isLoadingDeportista,
        // Metodos
        startCrearDeportista,
        startDeportistaPorID,
        clearActiveDeportista,
        updateDeportista,

        // Arbitros
        activeArbitro,
        arbitros,
        isLoadingArbitro,
        // Metodos
        crearArbitro,
        listadoArbitros,
        editarArbitro,
        updateArrayArbitros,
    }


}





