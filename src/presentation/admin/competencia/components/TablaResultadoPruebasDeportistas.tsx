
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import { Box, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useImagenes, usePruebas } from '../../../../hooks';
import { AlertaInformativa, BackdropScreen, TooltipAndIcon } from '../../../components';
import { useAuthStore } from '../../../../store';
import Swal from 'sweetalert2';






export const TablaResultadoPruebasDeportistas = () => {
    

    const { entidad } = useParams();
    const { toggleModalForm } = useImagenes();
    const usuario = useAuthStore(state => state.usuario);
    const { pruebasDeportista, startPruebaID, startEliminarPrueba } = usePruebas();

    const [cargando, setCargando] = useState(false);

    


    const handleEditarInfo = (id:string) => {
        if(usuario?.rol.nombre !== 'SUPER_ROL') return; 

        toggleModalForm(true);
        startPruebaID(id)
    }



    

    const handleEliminarInfo = async(id: string) => {
        const resp = await Swal.fire({
            title: `Eliminar Prueba`,
            text: `¿Esta seguro de eliminar esta prueba?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await Swal.fire({
                title: `Seguro De Eliminar Prueba`,
                text: `¿Cuidado va a eliminar esta prueba?`,
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Si'
            });
            if( resp.value ) {
                setCargando(true);
                await startEliminarPrueba(id);
                setCargando(false);
            }
        }
    }


    return (
        <>
        <BackdropScreen cargando={cargando} titulo="Espere por favor, eliminando prueba..." />


        {(pruebasDeportista.length > 0)
        ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell>#</TableCell>
                                <TableCell>Numero</TableCell>
                                <TableCell>Deportista</TableCell>
                                <TableCell>Entidad</TableCell>
                                <TableCell>Prueba</TableCell>
                                <TableCell>Tiempo</TableCell>
                                <TableCell>Acción</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {pruebasDeportista.map( (item: any, index) => {
                                const miclub = (entidad === item?.club_inscrito._id);
                                return  (
                                    <TableRow key={item.id} className={(miclub) ? 'oro' : ''}  sx={{cursor:'pointer'}}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{ item.numero_competencia.numero_competencia }</TableCell>
                                        <TableCell>{ item?.deportista.nombre }</TableCell>
                                        <TableCell>{ item.club_inscrito?.entidad?.nombre }</TableCell>
                                        <TableCell>{ item.prueba }</TableCell>
                                        <TableCell>{ item.tiempo }</TableCell>

                                        <TableCell>
                                            <TooltipAndIcon
                                                titulo="Editar Preuba"
                                                icono="editar"
                                                onClick={ () => handleEditarInfo(item.id) } 
                                            />

                                            <TooltipAndIcon
                                                titulo="Eliminar Prueba"
                                                icono="eliminar"
                                                color='red'
                                                onClick={ () => handleEliminarInfo(item.id) } 
                                            />
                                        </TableCell>
                                    </TableRow>
                                )
                            })
                            }
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

        :   <Grid container>
                <AlertaInformativa titulo="No hay registro de pruebas por el momento..."/>
            </Grid>
        }
        <Box sx={{height:'40px'}}></Box>
        </>
    )
}
