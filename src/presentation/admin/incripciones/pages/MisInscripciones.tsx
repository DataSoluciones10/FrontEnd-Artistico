
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useCompetencias, useInscripcionTemporada } from "../../../../hooks"
import { DisenioSinBotones } from "../../../layouts"
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { AlertaInformativa, BackdropScreen, CargandoMedio, TooltipAndIcon } from "../../../components";

import dayjs from "dayjs";




export const MisInscripciones = () => {

    const navigate = useNavigate();
    const { misInscripcionesClub, cargarInscripcionClub, startMisIncripciones } = useCompetencias();
    const { cargando, handleDescargarArchivo } = useInscripcionTemporada();



    useEffect(() => {
        startMisIncripciones();
    },[])



    const handleVerDeportistas = (id:string) => {
        navigate(`/admin/inscripcion/${id}/mesports`)
    }



    // const handleVerTodo = (ver:any) => {
    //     const { categoria_temporada, id } = ver;
    //     navigate(`/admin/inscripcion/${categoria_temporada._id}/${id}/vertodo`)
    // }


    // const handleGenerarFactura = async(pago:any) => {
    //     const datos = { insClub: pago.id, categoria: pago.categoria_temporada._id, 
    //         competencia: pago.categoria_temporada.competencia._id, 
    //         temporada: pago.categoria_temporada.temporada._id, 
    //     }

    //     const nombreArchivo = `Factura-${pago.entidad.nombre.replaceAll(' ', '')}`
    //     setCargando(true);
    //     const data = await DescargasService.descargarFacturaCompetencia(datos);
    //     setCargando(false);
    //     descargarPDF(data, nombreArchivo);
    // }
    


    if(cargarInscripcionClub) {
        return (
            <DisenioSinBotones titulo="Mis Inscripciones" subtitulo="Información de mis inscripciones a competencias">
                <CargandoMedio titulo="Cargando mis inscripciones en competencia..." />
            </DisenioSinBotones>
        )
    }
    

    
    return (
        <DisenioSinBotones titulo="Mis Inscripciones" subtitulo="Información de mis inscripciones a competencias">

            <BackdropScreen cargando={cargando} titulo="Espere por favor estamos generando su solicitud." />

            {(misInscripcionesClub.length > 0) 
            ?  <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{minWidth:700, overflowX:'auto'}}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Fecha</TableCell>
                                    <TableCell>Entidad</TableCell>
                                    <TableCell>Competencia</TableCell>
                                    <TableCell>Temporada</TableCell>
                                    <TableCell>Patin</TableCell>
                                    <TableCell>Acción</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {misInscripcionesClub.map((c: any) => (
                                <TableRow key={c.id}>
                                    <TableCell>{ dayjs(c.createdAt).format('DD[/]MMM[/]YYYY') }</TableCell >
                                    <TableCell>{ c.entidad.nombre }</TableCell>
                                    <TableCell>{ c.categoria_temporada?.competencia?.nombre }</TableCell>
                                    <TableCell>{ c.categoria_temporada?.temporada?.nombre }</TableCell>
                                    <TableCell>{ c.patin }</TableCell>
                                    <TableCell>
                                        <TooltipAndIcon
                                            titulo='Ver Deportistas Inscriptos'
                                            icono='deportistas'
                                            onClick={ () => handleVerDeportistas(c.id!) }
                                        />

                                        <TooltipAndIcon 
                                            titulo='Descargar Mi Planilla'
                                            icono='descargar'
                                            onClick={ () => 
                                            handleDescargarArchivo({id: c.categoria_temporada._id,entidad: c.entidad._id})
                                            }   
                                        />

                                        {/* <TooltipAndIcon 
                                            titulo='Resultados de Competencia'
                                            icono='ver'
                                            onClick={ () => handleVerTodo(c) }
                                        />
                                        <TooltipAndIcon 
                                            titulo='Factura de Pago'
                                            icono='descargar'
                                            onClick={ () => handleGenerarFactura(c) }
                                        /> */}
                                    </TableCell >
                                </TableRow >
                            ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper> 

            :   <AlertaInformativa titulo="No hay inscripciones en competencias por el momento..."/>
            }

            <Box sx={{height:'40px'}}></Box>
        </DisenioSinBotones>
    )

}
