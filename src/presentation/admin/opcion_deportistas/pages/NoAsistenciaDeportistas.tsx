
import { useState } from "react";

import { Box, Button, ButtonGroup, Grid } from "@mui/material"
import { BuscarDeportistaFacturas, TablaNoAsistenciasDiarias } from "../components"
import { useListadoNoAsistencia } from "../../../../hooks"
import { BackdropScreen, CargandoMedio } from "../../../components";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AsistenciasService } from "../../../../services";

import Swal from "sweetalert2";




// if (noAsistenciaXProfesorQuery.isError) {
    //     return (
    //         <Grid sx={{display:'flex', justifyContent:'center', alignItems:'center', height:'70vh'}}>
    //             <Typography textAlign='center' variant='h2'>{noAsistenciaXProfesorQuery.error.message}</Typography>
    //         </Grid>
    //     ) 
    // }




export const NoAsistenciaDeportistas = () => {


    const queryClient = useQueryClient(); 
    const { noAsistenciaXProfesorQuery, termino, chageTermino, chagePage, page } = useListadoNoAsistencia({ rol: 'DEPORTISTA' });
    const [cargando, setCargando] = useState(false);
    const [data, setData] = useState([]);


    const mutationAsistencia = useMutation({
        mutationFn: AsistenciasService.createAsistencias,
        onMutate: () => {
            setCargando(true);
        },
        onSuccess: () => {
            queryClient.removeQueries({
                queryKey: ['no-asistencia-diaria'],
            });
            setCargando(false);
        },
        onError: (error) => {
            Swal.fire('Error', error.message, 'error');
            setCargando(false);
        }
    });
    


    const handleAsistencias = async() => {
        if( data.length < 1) { return Swal.fire('Error', 'Debe seleccionar al menos un deportista.', 'error') }
        const resp = await Swal.fire({
            title: 'Generar Asistencia',
            text: '¿Esta seguro de generar esta asistencia.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            mutationAsistencia.mutate({deportistas: data});
        }
    }

    


    return (

        <Grid container sx={{width:'100%'}}>
            <BackdropScreen cargando={cargando} titulo="Espere por favor estamos generando su solicitud." />

            {(noAsistenciaXProfesorQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando asistencias del dia..." />
            :   <>
                    <BuscarDeportistaFacturas termino={ termino } chageTermino={chageTermino} />

                    <ButtonGroup size="small" variant="contained" sx={{width:'100%', mt:2, mb:2, display:'flex', justifyContent:'start', boxShadow:'none'}} disabled={data.length < 1}>
                        <Button onClick={ handleAsistencias }>Asistencia</Button>
                    </ButtonGroup>

                    <TablaNoAsistenciasDiarias data={noAsistenciaXProfesorQuery?.data}
                        chagePage={chagePage} page={page} selected={data} setSelected={setData}
                    />
                </>
            }
            <Box sx={{height:50}} />
        </Grid>
    )
}
