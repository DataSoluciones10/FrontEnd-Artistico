
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { DisenioPaginaClub } from "../../../layouts";
import { AlertaInformativa, CargandoMedio } from "../../../components";
import { useAsistenciasStore } from "../../../../store";
import dayjs from "dayjs";
import 'dayjs/locale/es';
dayjs.locale('es');







export const DetallesAsistenciaMes = () => {


    const { id } = useParams();
    const { isLoadingAsistencias, asistencias, asisMesActivo, startListadoAsistenciasXMes, limpiarAsistenciasAndMes } = useAsistenciasStore();



    useEffect(() => {
        if( id ) { startListadoAsistenciasXMes(id) }
        return () => limpiarAsistenciasAndMes();
    }, [id])




    if(isLoadingAsistencias) {
        return (
            <DisenioPaginaClub titulo="Asistencias de Mes" url="/admin/asistencia/reporte" add={false} subtitulo="Información del asistencias por mes">
                <CargandoMedio titulo="Cargando información de asistencias..." />
            </DisenioPaginaClub>
        )
    }



    return (

        <DisenioPaginaClub titulo="Asistencias de Mes" url="/admin/asistencia/reporte" add={false} subtitulo="Información del asistencias por mes">
            <>
            {(asisMesActivo && asistencias.length > 0) 
            ?   <>
                <Paper sx={{mt:2, width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{minWidth:700, overflowX:'auto'}}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Mes</TableCell>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Dias Pagos</TableCell>
                                    <TableCell>Dias Asistidos</TableCell>
                                    <TableCell>Diferencia</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell>{asisMesActivo.mes}</TableCell>
                                    <TableCell>{asisMesActivo.usuario.nombre}</TableCell>
                                    <TableCell>{ asisMesActivo.dias_pagos }</TableCell>
                                    <TableCell>{ asisMesActivo.dias_asistidos }</TableCell>
                                    <TableCell>
                                        <Typography sx={{color:(asisMesActivo.dias_pagos - asisMesActivo.dias_asistidos < 0) ? 'red' : 'green', fontWeight:'bold'}}>
                                            { asisMesActivo.dias_pagos - asisMesActivo.dias_asistidos }
                                        </Typography>
                                    </TableCell>
                                </TableRow >
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>


                <Paper sx={{mt:2, width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{minWidth:700, overflowX:'auto'}}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Fecha</TableCell>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Profesor</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {asistencias.map((as: any) => (
                                <TableRow key={as.id}>
                                    <TableCell>{ dayjs(as.createdAt).format('dddd, DD/MMM/YYYY') }</TableCell>
                                    <TableCell>{as.usuario.nombre}</TableCell>
                                    <TableCell>{ as.profesor.nombre }</TableCell>
                                </TableRow >
                            ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
                </>

            :   <AlertaInformativa titulo="No tienes asistecias en el momento..."/>
            }
            </>
        </DisenioPaginaClub>
    )
}
