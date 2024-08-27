
import { useState } from "react";

import { Box, Grid } from "@mui/material"
import { BuscarDeportistaFacturas, TablaNoAsistenciasDiarias } from "../components"
import { useListadoNoAsistencia } from "../../../../hooks"
import { CargandoMedio } from "../../../components";



// if (noAsistenciaXProfesorQuery.isError) {
//     return (
//         <Grid sx={{display:'flex', justifyContent:'center', alignItems:'center', height:'70vh'}}>
//             <Typography textAlign='center' variant='h2'>Error al cargar las asistencias: {noAsistenciaXProfesorQuery.error.message}</Typography>
//         </Grid>
//     ) 
// }




export const NoAsistenciaProfesores = () => {



    const { noAsistenciaXProfesorQuery, termino, chageTermino, chagePage, page } = useListadoNoAsistencia({ rol: 'PROFESOR' });
    const [data, setData] = useState([]);




    return (

        <Grid container sx={{width:'100%'}}>
            {(noAsistenciaXProfesorQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando asistencias del dia..." />
            :   <>
                    <BuscarDeportistaFacturas termino={ termino } chageTermino={chageTermino} />
                    <TablaNoAsistenciasDiarias data={noAsistenciaXProfesorQuery?.data} profesor 
                        chagePage={chagePage} page={page} selected={data} setSelected={setData}
                    />
                </>
            }
            <Box sx={{height:50}} />
        </Grid>
    )
}
