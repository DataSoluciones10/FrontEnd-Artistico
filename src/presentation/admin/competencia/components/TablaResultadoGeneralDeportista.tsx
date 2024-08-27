
import React, { useState } from 'react';

import { Box, Collapse, Grid, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { AlertaInformativa } from '../../../components';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';





export const TablaResultadoGeneralDeportista = ({ datos }: any) => {


    const [open, setOpen] = useState(null);


    const handleDesplegarInfo = (e:any, index:any) => {
        e.stopPropagation();
        setOpen(open === index ? null : index)
    }




    return (
        <>
        {(datos.length > 0)
        ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{width:50}} />
                                <TableCell>#</TableCell>
                                <TableCell>Numero</TableCell>
                                <TableCell>Deportista</TableCell>
                                <TableCell>Total</TableCell>
                            </TableRow>
                        </TableHead>


                        <TableBody>
                        {datos.map((item: any, index: any) => (
                            <React.Fragment key={item.uid || index}>
                            <TableRow>
                                <TableCell>
                                <IconButton size="small" onClick={(e) => handleDesplegarInfo(e, index)}>
                                    {open === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                                </IconButton>
                                </TableCell>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>{item.numero.numero_competencia}</TableCell>
                                <TableCell>{item.nombre}</TableCell>
                                <TableCell>{item.total}</TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
                                <Collapse in={open === index} timeout="auto">
                                    <Box sx={{ margin: 1 }}>
                                    <Table>
                                        {item.pruebas.map((prueba: any) =>
                                        <React.Fragment key={prueba.nombre}>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell sx={{ height: 10 }}>Fase</TableCell>
                                                {prueba.pruebas_tem.map((p: any, i: any) => (
                                                    <TableCell sx={{ height: 10 }} key={`${p.prueba}-${i}`}>
                                                    {p.prueba}
                                                    </TableCell>
                                                ))}
                                                <TableCell sx={{ height: 10 }}>Total</TableCell>
                                            </TableRow>
                                        </TableHead>

                                        <TableBody>
                                            <TableRow>
                                            <TableCell sx={{ height: 10 }}>{prueba.nombre}</TableCell>
                                            {prueba.pruebas_tem.map((p: any, i: any) => (
                                                <TableCell sx={{ height: 10 }} key={`${p.prueba}-${p.puntos}-${i}`}>
                                                    {p.puntos ?? <span style={{color:'red'}}>no-asistio</span>}
                                                </TableCell>
                                            ))}
                                            <TableCell sx={{ height: 10 }}>
                                                {prueba.pruebas_tem.reduce( (total:any, acc:any) => total + +acc.puntos, 0)}
                                            </TableCell>
                                            </TableRow>
                                        </TableBody>
                                        </React.Fragment>)}
                                    </Table>
                                    </Box>
                                </Collapse>
                                </TableCell>
                            </TableRow>
                            </React.Fragment>
                        ))}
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
