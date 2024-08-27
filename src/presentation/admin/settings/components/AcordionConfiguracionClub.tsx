
import React from "react";

import { Accordion, AccordionDetails, AccordionSummary, Avatar, Box, CardActionArea, CardContent, Divider, Grid, Typography } from "@mui/material"
import { iconos } from "../../../../data"
import { originalTheme } from "../../../../theme"
import { separadorMillares } from "../../../../helpers"
import { useConfiguracionClubStore } from "../../../../store";
import { useImagenes } from "../../../../hooks";





export const AcordionConfiguracionClub = ({ config }:any) => {


    const { starActiveConfiguracion } = useConfiguracionClubStore();
    const { toggleModalForm } = useImagenes();




    const handleEditarInfo = (e:any) => {
        e.stopPropagation();
        starActiveConfiguracion(config);
        toggleModalForm(true);
    }





    return (
        
        <Accordion elevation={3} sx={{py:1}}>  
            <AccordionSummary expandIcon={ iconos['expandir'] }>
                <Typography variant="h3" sx={{color:'black', fontSize:'15px'}}>{ config.club.nombre }</Typography>
            </AccordionSummary>

            <AccordionDetails onClick={ (e:any) => handleEditarInfo(e) } >
                <Grid item xs={12}>

                    <CardActionArea sx={{width:'100%', mt:-2}} >
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'45px', height:'45px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['calendario'], {sx:{fontSize:25, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Dia de Corte</Typography>
                                    <Typography variant="body2" color="text.secondary">dia de corte ultimo plazo</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                                Dia { config.corte_pago }
                            </Typography>
                        </CardContent>
                    </CardActionArea>

                    <Divider />

                    <CardActionArea sx={{width:'100%'}} >
                        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                            <Box sx={{display: 'flex', alignItems:'center'}}>
                                <Avatar sx={{width:'45px', height:'45px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                    { React.cloneElement(iconos['pago'], {sx:{fontSize:25, color:`primary.main`} }) }
                                </Avatar>
                                <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                    <Typography variant="h3">Valor de Pago</Typography>
                                    <Typography variant="body2" color="text.secondary">valor real a pagar</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                                { `$${separadorMillares(config.valor_pago)}` }
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                    {/* <Divider /> */}

                </Grid>
            </AccordionDetails>
        </Accordion>
    )


}
