
import { useNavigate, useParams } from 'react-router-dom';

import { Box, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { usePruebas } from '../../../../hooks';
import { AlertaInformativa } from '../../../components';







export const TablaResultadoPruebasEntidades = ({ bloquear=false }:any) => {


    const { id, entidad } = useParams(); 
    const navigate = useNavigate();
    const { pruebasEntidad } = usePruebas();



    const handleInfoPremiacion = (item:any) => {
        navigate(`/admin/pruebas/${id}/entidad/${item.idClub}`)
    }



    return (
        <>
        {(pruebasEntidad.length > 0)

        ?   <Paper sx={{width:'100%',maxWidth:{xs:500, sm:'100%', md:'100%'}, overflowX:'auto', my:7}}>
                <TableContainer>
                    <Table sx={{ minWidth: 450 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>#</TableCell>
                                <TableCell>Entidad</TableCell>
                                <TableCell>Oros</TableCell>
                                <TableCell>Platas</TableCell>
                                <TableCell>Bronces</TableCell>
                                <TableCell>Deportistas</TableCell>
                                <TableCell>Invitado</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {pruebasEntidad.map( (item: any, index) => {
                                const miclub = (entidad === item?.idClub);
                                const clickEntidad = (entidad === item?.idClub) || !bloquear;

                                return  (
                                <TableRow key={item.idClub} 
                                    sx={{cursor:(clickEntidad) ? 'pointer' : 'default'}} 
                                    className={`${(miclub) ? 'oro' : ''}`}
                                    onClick={ (clickEntidad) ? () => handleInfoPremiacion(item) : undefined}
                                >
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{ item.nombre }</TableCell>
                                    <TableCell>{ item.oro }</TableCell>
                                    <TableCell>{ item.plata }</TableCell>
                                    <TableCell>{ item.bronce }</TableCell>
                                    <TableCell>{ item.deportistas }</TableCell>
                                    <TableCell>{(item.invitado) ? 'SI' : 'NO' }</TableCell>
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
