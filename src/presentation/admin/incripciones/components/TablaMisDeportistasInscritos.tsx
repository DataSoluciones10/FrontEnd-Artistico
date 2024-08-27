
import { useNavigate } from 'react-router-dom';

import { Box, Grid, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { AlertaInformativa, TooltipAndIcon } from '../../../components';
import { useInscripcionStore } from '../../../../store';
import { useInscriciones } from '../../../../hooks';
import { getEnvVariables } from '../../../../helpers';

import Swal from 'sweetalert2';


const { VITE_APP_PAGINADO: paginado } = getEnvVariables();






export const TablaMisDeportistasInscritos = ({ deportistas, chagePage, page }:any) => {


    const navigate = useNavigate();
    const { total } = useInscripcionStore();
    const { mutationInscripcion } = useInscriciones();




    const handleEliminar = async(id:string) => {
        const resp = await Swal.fire({
            title: 'Eliminar Inscripción',
            text: '¿Esta seguro de eliminar esta inscripción.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            mutationInscripcion.mutate(id);
        }
    }




    const handleVerTodo = (deportista:any) => {
        console.log(deportista);
        navigate(`/admin/pruebas/${deportista.deportista._id}/${deportista.categoria_temporada._id}/tem`)
    }



    return (

        <Grid item sx={{width: '100%', height:'100%'}}> 
            {(deportistas.length > 0)
            ?   <Paper sx={{width:'100%', maxWidth:{xs:500, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{minWidth:700, overflowX:'auto'}}> 
                            <TableHead>
                                <TableRow>
                                    <TableCell>#</TableCell>
                                    <TableCell>NOMBRE</TableCell>
                                    <TableCell>CATEGORIA</TableCell>
                                    <TableCell>RAMA</TableCell>
                                    <TableCell>CLUB</TableCell>
                                    <TableCell>INVITADO</TableCell>
                                    <TableCell>ACCIÓN</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {deportistas.map( ( d:any ) => (
                                    <TableRow key={d.id}>
                                        <TableCell >
                                            { (d.numero_competencia) 
                                            ?   d.numero_competencia.numero_competencia
                                            :   <Typography color='error' variant="body2">No Generado</Typography>
                                            }
                                        </TableCell>
                                        <TableCell>{ d.deportista?.nombre }</TableCell>
                                        <TableCell>{ d.categoria }</TableCell>
                                        <TableCell>{ d.rama }</TableCell>
                                        <TableCell>{ d.entidad.nombre }</TableCell>
                                        <TableCell>{(d.invitado) ? 'SI' : 'NO'}</TableCell>
                                        <TableCell>  
                                            <TooltipAndIcon
                                                titulo='Eliminar Inscripción'
                                                icono='eliminar'
                                                onClick={ () => handleEliminar(d.id!) }
                                                color='red'
                                            />

                                            <TooltipAndIcon 
                                                titulo='Resultados de Competencia'
                                                icono='ver'
                                                onClick={ () => handleVerTodo(d) }
                                            />
                                        </TableCell >
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                            <Pagination count={Math.ceil(total / +paginado)} disabled={Math.ceil(total / +paginado) === 1}
                                variant="outlined" page={page + 1} color="primary" 
                                onChange={ (_, newValor) => chagePage(newValor) } 
                            />
                        </Stack>

                    </TableContainer>
                </Paper>

            :   <AlertaInformativa titulo={`No hay inscripciones de deportista por el momento...`}/>

            }

            <Box sx={{height:70}} />
        </Grid>
    )
}
