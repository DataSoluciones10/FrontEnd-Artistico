
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { useComponeteTemporadas, usePruebas } from '../../../../hooks';
import { useClasificatoriaStore } from '../../../../store';

import dayjs from 'dayjs';








export const TablaPruebasXArbitroU10 = () => {


    const { pruebasDeportista } = usePruebas();
    const { categoriaTem } = useComponeteTemporadas();
    const { clasificatoriasXJuez } = useClasificatoriaStore();



    
    return (
        <>
        {(!categoriaTem?.clasificatoria)
        ?   <Paper sx={{ width:'100%', maxWidth:{xs:600, sm:900, md:'100%'}, overflowX:'auto',my:3 }}>
                <TableContainer>
                    <Table sx={{width:'100%', maxWidth:'100%', overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{minWidth:'150px'}}>Fecha</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Prueba</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Numero</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Tiempo</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Faltas</TableCell>
                            </TableRow>
                        </TableHead>
                        {(pruebasDeportista.length > 0)
                        ?   <TableBody>
                                {(pruebasDeportista.map( item => (
                                <TableRow key={item.id} >
                                    <TableCell>{dayjs(item.createdAt).format('DD[/]MMM[/]YYYY HH:mm')}</TableCell>
                                    <TableCell>{item.prueba}</TableCell>
                                    <TableCell>{item.numero_competencia.numero_competencia}</TableCell>
                                    <TableCell>{item.tiempo}</TableCell>
                                    <TableCell>
                                        {(item.faltas) ? item.faltas.length : 0}
                                    </TableCell>
                                </TableRow>
                                )))
                                }
                            </TableBody>
                        
                        :   <TableBody>
                                <TableRow>
                                    <TableCell sx={{py:3}} align="center" colSpan={5}>
                                        <Typography variant='h3'>No tienes registros por el momento</Typography>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        }
                    </Table>
                </TableContainer>
            </Paper>

        :   <Paper sx={{width:'100%', maxWidth:{xs:600, sm:900, md:'100%'}, overflowX:'auto',my:3}}>
                <TableContainer>
                    <Table sx={{width:'100%', maxWidth:'100%', overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{minWidth:'150px'}}>Prueba</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Numero</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Tiempo</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Bateria #</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>Ronda</TableCell>
                                <TableCell sx={{minWidth:'150px'}}>faltas</TableCell>
                            </TableRow>
                        </TableHead>
                        {(clasificatoriasXJuez.length > 0)
                        ?   <TableBody>
                                {(clasificatoriasXJuez.map( item => (
                                <TableRow key={item.id} >
                                    <TableCell>{item.prueba}</TableCell>
                                    <TableCell>{item.numero_competencia.numero_competencia}</TableCell>
                                    <TableCell>{item.tiempo}</TableCell>
                                    <TableCell>{item.bateria}</TableCell>
                                    <TableCell>{item.ronda}</TableCell>
                                    <TableCell>
                                        {(item.faltas) ? item.faltas.length : 0}
                                    </TableCell>
                                </TableRow>
                                )))
                                }
                            </TableBody>
                        
                        :   <TableBody>
                                <TableRow>
                                    <TableCell sx={{py:3}} align="center" colSpan={6}>
                                        <Typography variant='h3'>Agregue Items Por Favor</Typography>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        }
                        
                    </Table>
                </TableContainer>
            </Paper>
        }
        </>
    )
}
