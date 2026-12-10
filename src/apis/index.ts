

import { apiClientServer } from './apiClientServer';


// USUARIOS API
export const authApi = apiClientServer("auth");
export const usuariosApi = apiClientServer("usuarios");
export const deportistasApi = apiClientServer("deportistas");
export const clubesApi = apiClientServer("clubes");
// UTILIDADES APIS
export const descargasApi = apiClientServer("descargas");
// SISTEMA APIS
export const rolesApi = apiClientServer("roles");
export const ciudadesApi = apiClientServer("ciudades");
export const categoriaPatinApi = apiClientServer("catpatin");
export const faltasApi = apiClientServer("faltas");
// SISTEMA COMPETENCIAS
export const abonosEntidadApi = apiClientServer("abonoentidad");
export const clasificatoriaApi = apiClientServer("clasificatoria");
export const competenciaApi = apiClientServer("competencia");
export const generarBateriasApi = apiClientServer("generarbateria");
export const inscripcionApi = apiClientServer("inscripcion");
export const inscripcionClubApi = apiClientServer("inscriclub");
export const pruebasApi = apiClientServer("pruebas");
export const temporadaApi = apiClientServer("temporada");
export const categoriaTemporadaApi = apiClientServer("cattemporada");
export const historialNumeroApi = apiClientServer("historialnumero");
