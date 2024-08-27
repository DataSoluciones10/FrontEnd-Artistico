

import { useCategoriaPatinStore, useCiudadesStore, useRolesStore } from "../../store";





export const useSistema = () => {

    /* *** Roles *** */
    const roles = useRolesStore( state => state.roles );
    const rol = useRolesStore( state => state.activeRol );
    const crearRol = useRolesStore( state => state.startCrearRol );
    const listadoRoles = useRolesStore( state => state.startListadoRoles );
    const startRolPorID = useRolesStore( state => state.startRolPorID );
    const clearActiveRol = useRolesStore( state => state.clearActiveRol );
    const editarRol = useRolesStore( state => state.startUpdateRol );

    /* *** Ciudades *** */
    const startLoadingCitys = useCiudadesStore( state => state.startListadoCiudades );
    const citys = useCiudadesStore( state => state.ciudades );

    /* *** Departamentos *** */
    const listadoRegiones = useCiudadesStore( state => state.startListadoRegiones );
    const regiones = useCiudadesStore( state => state.regiones );


     /* *** Categoria Patin *** */
     const categoriasPatin = useCategoriaPatinStore( state => state.categoriasPatin );
     const listadoCategoriaPatin = useCategoriaPatinStore( state => state.startListadoCategoriaPatin );
    


    



    return {
        rol,
        roles,
        citys,
        regiones,
        categoriasPatin,

        crearRol,
        listadoRoles,
        startRolPorID,
        clearActiveRol,
        editarRol,

        startLoadingCitys,
        listadoRegiones,

        listadoCategoriaPatin,

    }

}