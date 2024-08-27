
import { useEffect, useState } from 'react';

import { Box, Checkbox, Grid, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { AlertaInformativa, ModalFormulario } from '../../../components';
import { useComponeteTemporadas, useInscripcionTemporada } from '../../../../hooks';
import { FormCambiarNumero } from './FormCambiarNumero';
import { useInscripcionStore } from '../../../../store';
import { getEnvVariables } from '../../../../helpers';

const { VITE_APP_PAGINADO: paginado } = getEnvVariables();






export const TablaInscripcionesXPatin = ({ deportistas, data, setData, chagePage, page }:any) => {


    const { activeNumero } = useComponeteTemporadas();
    const { handleCambiarNumero, cerrarModalTabla } = useInscripcionTemporada();
    const { total } = useInscripcionStore();

    const [sport, setSport] = useState([]);


    useEffect(() => {
        if(deportistas) {
            setSport(deportistas)
        }
    }, [deportistas])
    


    const handleSelectAllClick = ( event:any ) => {
        if (event.target.checked) {
            const newSelected = deportistas.map( (p:any) => p );
            setData(newSelected);
            return;
        }
        setData([]);
    };


    
    const handleClick = (name:any) => {
        (data.some((item:any) => item.id === name.id)) 
        ?   setData((prevSelected:any) => prevSelected.filter((item:any) => item.id !== name.id))
        :   setData((prevSelected:any) => [...prevSelected, name])
    };
    



    return (

        <Grid item sx={{width: '100%', height:'100%'}}> 
            {(deportistas.length > 0)
            ?   <Paper sx={{width:'100%', maxWidth:{xs:500, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{minWidth:700, overflowX:'auto'}}> 
                            <TableHead>
                                <TableRow>
                                    <TableCell>
                                        <Checkbox color="info"
                                        indeterminate={ data.length > 0 && data.length < deportistas.length }
                                        checked={ deportistas.length > 0 && data.length === deportistas.length }
                                        onChange={ handleSelectAllClick }
                                        />
                                    </TableCell>
                                    <TableCell>#</TableCell>
                                    <TableCell>NOMBRE</TableCell>
                                    <TableCell>CATEGORIA</TableCell>
                                    <TableCell>RAMA</TableCell>
                                    <TableCell>CLUB</TableCell>
                                    <TableCell>INVITADO</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                { sport.map( ( d:any ) => (
                                    <TableRow hover tabIndex={-1} key={d.id} onClick={ (_) => handleClick(d)}>
                                        <TableCell padding="checkbox">
                                            <Checkbox color="primary" checked={data.some( (item:any) => item.id === d.id )} />
                                        </TableCell>
                                        <TableCell onClick={ (e) => handleCambiarNumero(e, d)} sx={{cursor:'pointer'}}>
                                            { (d.numero_competencia) 
                                            ?   d.numero_competencia.numero_competencia
                                            :   <Typography color='error' variant="body2">No Generado</Typography>
                                            }
                                        </TableCell>
                                        <TableCell>{ d.deportista?.nombre }</TableCell>
                                        <TableCell>{ d.categoria }</TableCell>
                                        <TableCell>{ d.rama }</TableCell>
                                        <TableCell>{ d.entidad?.nombre }</TableCell>
                                        <TableCell>{(d.invitado) ? 'SI' : 'NO'}</TableCell>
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
            

            <ModalFormulario titulo="Cambiar Numero Deportista" onClose={cerrarModalTabla} valor={activeNumero}>
                <FormCambiarNumero sport={sport} setSport={setSport} />
            </ModalFormulario>
            

            <Box sx={{height:70}} />
            
        </Grid>
    )
}
