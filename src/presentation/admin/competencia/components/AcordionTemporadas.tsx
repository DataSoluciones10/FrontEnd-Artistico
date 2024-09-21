
import React from "react";

import { Accordion, AccordionDetails, AccordionSummary, Avatar, Box, CardActionArea, CardContent, Divider, Grid, Typography } from "@mui/material";
import { originalTheme } from "../../../../theme";
import { iconos } from "../../../../data";
import { useAcordionHook, useComponeteTemporadas, useImagenes } from "../../../../hooks";
import { FasesTemporadaXPatin } from "./FasesTemporadaXPatin";
import { generarTituloCategoriaTemporada } from "../../../../helpers";
import { BackdropScreen } from "../../../components";

import Swal from "sweetalert2";





export const AcordionTemporadas = ({ item, setCargandoMedio }: any) => {

    
    const { valorAcordion } = useImagenes();
    const { generarNumeracionTem, actualizarXNumeracionCategoria } = useComponeteTemporadas();
    const { updateFaseXPatin, handleDesplegarAcordion, 
            handleEnviarRuta, handleIrPagos, cargando,
            handleEditarInfo } = useAcordionHook();


    // const fasesPermitidas = ['EN_COMPETENCIA', 'TERMINADA', 'CERRADA'];
    // const isFase = (fasesPermitidas.includes(generarTituloCategoriaTemporada(item.fases)));



    const generarNumeracion = async() => {
        const resp = await Swal.fire({
            title: `Generar numeración masiva`,
            text: `¿Esta seguro de generar numeración masiva?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            setCargandoMedio(true);
            const resultado = await generarNumeracionTem(item);
            actualizarXNumeracionCategoria(resultado);
        }
        setCargandoMedio(false);
    }



    return (

        <>
        <BackdropScreen cargando={cargando} titulo="Espere por favor estamos realizando el cierre de la competencia." />

        <Accordion elevation={3} expanded={valorAcordion === item.titulo} onChange={() => handleDesplegarAcordion(item.titulo)} 
                sx={{width:'100%', py:1, mt:1}} >  
            <AccordionSummary expandIcon={ iconos['expandir'] }>
                <Typography variant="h3" sx={{color:'black', fontSize:'15px'}}>{item.titulo}</Typography>
            </AccordionSummary>

            <AccordionDetails sx={{mt:-4}}>
                <Grid item xs={12} sx={{pt:2}}>
                    
                    
                    {/* <CardActionArea disabled={!isFase} sx={{width:'100%'}} onClick={ () => handleIniciartemporada(`${item.id}`)}>
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'50px', height:'50px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }}>
                                { React.cloneElement(iconos[(isFase) ? 'iniciar' : 'stop'], {sx:{fontSize:30, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">{(isFase) ? 'Iniciar' : 'Preparar Temporada' }</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {(isFase) ? 'iniciar competencia' : 'preparar fases de temporada'}
                                    </Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                    <Divider /> */}


                    <CardActionArea disabled={item.generar_numeros} sx={{width:'100%'}} onClick={() => generarNumeracion()}>
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'50px', height:'50px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['numeracion'], {sx:{fontSize:30, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Generar Numero</Typography>
                                    <Typography variant="body2" color="text.secondary">generar numeración masiva de deportistas</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:(item.generar_numeros) ? 'green' : 'red'}}>
                                { (item.generar_numeros) ? 'YA GENERADO' : 'PENDIENTE' }
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                    <Divider />


                    <CardActionArea sx={{width:'100%'}} onClick={ () => updateFaseXPatin(item) } >
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'50px', height:'50px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['fase'], {sx:{fontSize:30, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Fases</Typography>
                                    <Typography variant="body2" color="text.secondary">fase de temporada</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                                { generarTituloCategoriaTemporada(item.fases) }
                            </Typography>
                        </CardContent>
                        <CardContent sx={{display:'flex', width:'100%'}}>
                            <FasesTemporadaXPatin fases={generarTituloCategoriaTemporada(item.fases)} />
                        </CardContent>
                    </CardActionArea>
                    <Divider />


                    <CardActionArea sx={{width:'100%'}} onClick={ () => handleEnviarRuta(`${item.id}`, 'deportistas') } >
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'50px', height:'50px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['usuarios'], {sx:{fontSize:30, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Deportistas</Typography>
                                    <Typography variant="body2" color="text.secondary">deportistas inscritos</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                                { item.numero_deportistas }
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                    <Divider />


                    <CardActionArea sx={{width:'100%'}} onClick={ () => handleEnviarRuta(`${item.id}`, 'entidades') }>
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'50px', height:'50px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['club'], {sx:{fontSize:30, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Entidades</Typography>
                                    <Typography variant="body2" color="text.secondary">clubes o escuelas inscritos</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                                { item.numero_entidades }
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                    <Divider />

            
                    <CardActionArea sx={{width:'100%'}} onClick={ () => handleIrPagos(item.id) }>
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'50px', height:'50px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['pago'], {sx:{fontSize:30, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Pagos</Typography>
                                    <Typography variant="body2" color="text.secondary">pagos por club o escuela</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                    <Divider />


                    <CardActionArea sx={{width:'100%'}} onClick={ () => handleEditarInfo(item.id) }>
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'50px', height:'50px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['editar'], {sx:{fontSize:30, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Editar Fases Temporada</Typography>
                                    <Typography variant="body2" color="text.secondary">edita tu configuración de temporada</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                    <Divider />

                </Grid>
            </AccordionDetails>
        </Accordion>
        </>

    )
}
