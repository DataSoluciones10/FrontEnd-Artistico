
import { Box, Grid, Typography } from '@mui/material';
import { BuscarDeportistaFacturas, TablaAsistenciasDiarias } from "../components"
import { useListadoAsistencias } from "../../../../hooks"
import { CargandoMedio } from "../../../components";






export const AsistenciaDeportistas = () => {


    const { asistenciaXProfesorQuery, termino, chageTermino, chagePage, page } = useListadoAsistencias({ rol: 'DEPORTISTA' });


    if (asistenciaXProfesorQuery.isError) {
        return (
            <Grid sx={{display:'flex', justifyContent:'center', alignItems:'center', height:'70vh'}}>
                <Typography textAlign='center' variant='h2'>Error al cargar las asistencias: {asistenciaXProfesorQuery.error.message}</Typography>
            </Grid>
        ) 
    }


    return (

        <Grid container sx={{width:'100%'}}>
            
            {(asistenciaXProfesorQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando asistencias del dia..." />
            :   <>
                    <BuscarDeportistaFacturas termino={ termino } chageTermino={chageTermino} />
                    <TablaAsistenciasDiarias chagePage={chagePage} page={page} 
                        data={asistenciaXProfesorQuery?.data} 
                    />
                </>
            }
            <Box sx={{height:50}} />
        </Grid>
    )
}
