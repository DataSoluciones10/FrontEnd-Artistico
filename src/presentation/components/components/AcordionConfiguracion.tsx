
import React, { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Avatar, Box, CardActionArea, CardContent, Divider, Grid, Typography } from "@mui/material"
import { iconos } from '../../../data';
import { originalTheme } from '../../../theme';




export const AcordionConfiguracion = ({ titulo='Sin Titulo', items=[] }:any) => {


    const [expandir] = useState(true);



    return (
       
        <Accordion elevation={3} sx={{py:1}} expanded={expandir}>  
            <AccordionSummary expandIcon={ iconos['expandir'] }>
                <Typography variant="h3" sx={{color:'black', fontSize:'15px'}}>{ titulo }</Typography>
            </AccordionSummary>


            {items.map( (item: any) => (
                <AccordionDetails key={item.titulo} onClick={ item.funcion } >
                    <Grid item xs={12}>
                        <CardActionArea sx={{width:'100%', mt:-2}} >
                            <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',height:'100%'}}>
                                <Box sx={{display: 'flex', alignItems:'center'}}>
                                    <Avatar sx={{width:'45px', height:'45px', bgcolor:'white', mr:1, color:'black', border:`3.5px solid ${originalTheme.palette.primary.main}` }} >
                                        { React.cloneElement(iconos[item.icono], {sx:{fontSize:25, color:`primary.main`} }) }
                                    </Avatar>
                                    <Box sx={{display: 'flex', flexDirection:'column', justifyContent:'center'}}>
                                        <Typography variant="h3">{ item.titulo }</Typography>
                                        <Typography variant="body2" color="text.secondary">{ item.subtitulo }</Typography>
                                    </Box>
                                </Box>
                                {/* <Typography variant="h3" sx={{fontSize:'13px', color:'text.secondary'}}>
                                    subtitulo
                                </Typography> */}
                            </CardContent>
                        </CardActionArea>
                        <Divider />
                    </Grid>
                </AccordionDetails>
            ))

            }


        </Accordion>
    )



}
