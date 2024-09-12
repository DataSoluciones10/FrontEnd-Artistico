
import { Navigate, Route, Routes } from "react-router-dom";

import { Box, Toolbar, useMediaQuery, useTheme } from "@mui/material";
import { Main } from "../../../theme";
import { NavBarScreen, SlideShowMenu } from "../../shared";
import { useSidebarStore } from "../../../store";

// Rutas de Dashboard
import { HomeScreen, MiPerfilScreen } from "../home/pages";
// Rutas de Usuarios
import { CrearDeportistas, CrearProfesores, DeportistasXProfesor, EditarDeportista, EditarProfesor, MisDeportistas, MisProfesores } from "../users/pages";
import { CrearUsuarios, EditarDeportistaAdmin, EditarUsuario, ListadoTodoDeportistas, ListadoUsuarios } from "../users/admin";

// Rutas de Competencia
import { AbonosXTemporadaXClub, CrearArbitro, CrearCompetencia, CrearTemporada, DashboardDeInicioTemporada, DetallesTemporada, EditarArbitro, EditarCategoriaTemporada, EditarCompetancia, GeneralXCompetenciaCategoria, GenerarBateriasArbitro, MisArbitros, MisCompetencias, PagosDeTemporada, RegistroDePruebas, RegistroPruebasXEntidad, ReporteClasificatoria, TemporadasDeCompetencia, TomarTiemposArbitros } from "../competencia/pages";
// Rutas de Sistema
import { ActualizarRol, CrearRol, ListadoFaltas, ListadoRoles } from "../sistema/pages";
// Rutas de Clubes
import { CrearClub, EditarMiClub, MisClubes } from "../clubes/page";
import { EditarClubes, ListadoDeClubes } from "../clubes/admin";
// Rutas de Inscripciones
import { DeportistasInscritos, DetallesCompetenciaVerProfesor, InscripcionClubesXPatin, InscripcionDeportistasXPatin, InscripcionXTemXPatinXClubDepor, InscripcionesSccreen, MisInscripciones, VerDetallesInscripcionClub } from "../incripciones/pages";
// Rutas de configuracion director club
import { ConfiguracionClubes, CrearConfiguracionClub, TutorialesJoySports } from "../settings/pages";
// Rutas de Pago club
import { DetallesAsistenciaMes, ListadoAsistencias, ListadoFacturasDeportista, ListadoPagosXDeportista, ReporteAsistenciasFiltro, ReportePagosFiltro } from "../opcion_deportistas/pages";
import { GenerarClasificatoriaArbitro } from "../competencia/views";
import { ListadoCompetencia } from "../competencia/admin";






export const AdminRoutes = () => {


    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isSidebarOpen = useSidebarStore( state => state.isSidebarOpen );
  


    return (
      <>
        <Box sx={{display:'flex'}}>
          <NavBarScreen />
          <SlideShowMenu />

          <Main open={isSidebarOpen && !isMobile} theme={undefined}>
            <Toolbar />
            {/* <Box sx={{width:'100%', height:'100%', margin:'0 auto', boxSizing:'border-box', flexGrow:1, overflow: 'auto'}}> */}

              <Routes>
                  {/* Rutas de Inicio */}
                  <Route path="/" element={ <HomeScreen /> } />
                  <Route path="myperfil" element={ <MiPerfilScreen /> } />
                  {/* Rutas de Usuarios */}
                  <Route path="/user/all" element={ <ListadoUsuarios /> } />
                  <Route path="/user/create" element={ <CrearUsuarios /> } />
                  <Route path="/user/:id/update" element={ <EditarUsuario /> } />
                  <Route path="/profesores/list" element={ <MisProfesores /> } />
                  <Route path="/profesor/create" element={ <CrearProfesores /> } />
                  <Route path="/profesor/:id/update" element={ <EditarProfesor /> } />
                  <Route path="/deportistas/all" element={ <ListadoTodoDeportistas /> } />
                  <Route path="/deportistas/list" element={ <MisDeportistas /> } />
                  <Route path="/deportistas/asignados" element={ <DeportistasXProfesor /> } />
                  <Route path="/deportista/create" element={ <CrearDeportistas /> } />
                  <Route path="/deportista/:id/update" element={ <EditarDeportista /> } />
                  <Route path="/deportistas/:id/edit" element={ <EditarDeportistaAdmin /> } />

                  {/* Rutas de Clubes */}
                  <Route path="/clubes/list" element={ <ListadoDeClubes /> } />
                  <Route path="/club/create" element={ <CrearClub /> } />
                  <Route path="/club/:id/update" element={ <EditarClubes /> } />
                  <Route path="/miclub/:id/update" element={ <EditarMiClub /> } />
                  <Route path="/club/miclub" element={ <MisClubes /> } />
                  {/* Rutas de Competencia */}
                  <Route path="/competencia/all" element={ <ListadoCompetencia /> } />
                  <Route path="/competencia/miss" element={ <MisCompetencias /> } />
                  <Route path="/competencia/create" element={ <CrearCompetencia /> } />
                  <Route path="/competencia/:id/update" element={ <EditarCompetancia /> } />
                  <Route path="/competencia/:competencia/temporadas" element={ <TemporadasDeCompetencia /> } />
                  <Route path="/competencia/:id/general" element={ <GeneralXCompetenciaCategoria /> } />
                  {/* Rutas de Temporadas */}
                  <Route path="/temporada/:competencia/create" element={ <CrearTemporada /> } />
                  <Route path="/:temporada/todo" element={ <DetallesTemporada /> } />
                  <Route path="/temporada/:id/entidades" element={ <InscripcionClubesXPatin /> } />
                  <Route path="/temporada/:id/deportistas" element={ <InscripcionDeportistasXPatin /> } />
                  <Route path="/temporada/:id/xclub" element={ <InscripcionXTemXPatinXClubDepor /> } />
                  <Route path="/abonos/:insclub/:categoria" element={ <AbonosXTemporadaXClub /> } />
                  <Route path="/temporada/:id/pagos" element={ <PagosDeTemporada /> } />
                  <Route path="/inicio/:id/xpatin" element={ <DashboardDeInicioTemporada /> } />
                  <Route path="/categtemp/:id/edit" element={ <EditarCategoriaTemporada /> } />
                  {/* Toma de Tiempos */}
                  <Route path="/tomar/tiempos" element={ <TomarTiemposArbitros /> } />
                  <Route path="/baterias/generar" element={ <GenerarBateriasArbitro /> } />
                  <Route path="/serie/clasificatoria" element={ <GenerarClasificatoriaArbitro /> } />
                  <Route path="/arbitros/all" element={ <MisArbitros /> } />
                  <Route path="/arbitros/create" element={ <CrearArbitro /> } />
                  <Route path="/arbitros/:id/update" element={ <EditarArbitro /> } />
                  {/* Registros de Pruebas */}
                  <Route path="/registro/prueba/:id" element={ <RegistroDePruebas /> } />
                  <Route path="/reporte/clasificatoria/:id" element={ <ReporteClasificatoria /> } />
                  <Route path="/pruebas/:id/entidad/:entidad" element={ <RegistroPruebasXEntidad /> } />
                  {/* Rutas de Inscripciones */}
                  <Route path="/inscripcion/realizar" element={ <InscripcionesSccreen /> } />
                  <Route path="/inscripcion/misins" element={ <MisInscripciones /> } />
                  <Route path="/inscripcion/:id/mesports" element={ <DeportistasInscritos /> } />
                  <Route path="/inscripcion/:id/:entidad/vertodo" element={ <DetallesCompetenciaVerProfesor /> } />
                  <Route path="/inscripcion/:id/detail" element={ <VerDetallesInscripcionClub /> } />

                  {/* Rutas de Opciones Deportistas */}
                  <Route path="/factura/listado" element={ <ListadoFacturasDeportista /> } />
                  <Route path="/factura/reporte" element={ <ReportePagosFiltro /> } />
                  <Route path="/deportista/:id/mensualidad" element={ <ListadoPagosXDeportista /> } />
                  <Route path="/asistencia/listado" element={ <ListadoAsistencias /> } />
                  <Route path="/asistencia/reporte" element={ <ReporteAsistenciasFiltro /> } />
                  <Route path="/asistencia/:id/detail" element={ <DetallesAsistenciaMes /> } />

                  {/* Rutas de Configuracion Director */}
                  <Route path="/setting/director" element={ <ConfiguracionClubes /> } />
                  <Route path="/setting/create" element={ <CrearConfiguracionClub /> } />
                  <Route path="/setting/create" element={ <CrearConfiguracionClub /> } />
                  <Route path="/setting/tutoriales" element={ <TutorialesJoySports /> } />



                  {/* Rutas de Sistema */}
                  <Route path="/rol/list" element={ <ListadoRoles /> } />
                  <Route path="/rol/create" element={ <CrearRol /> } />
                  <Route path="/rol/:id/update" element={ <ActualizarRol /> } />
                  <Route path="/faltas/list" element={ <ListadoFaltas /> } />



                  <Route path="/*" element={ <Navigate to="/" /> } />
              </Routes>


          </Main>
        </Box>
      </>
    )
}
