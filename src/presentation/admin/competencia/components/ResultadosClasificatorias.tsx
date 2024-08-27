
import React from "react";
import { Divider, Grid, List, ListItem, Typography, useTheme } from "@mui/material";
import { useClasificatoriaStore } from "../../../../store";
import { AcordionScreen, BackdropScreen } from "../../../components";


const titulos = ["Primera", "Segunda", "Tercera", "Cuarta", "Quinta", "Sexta", "Séptima", "Octava", "Novena", "Décima"];




export const ResultadosClasificatorias = () => {


    const theme = useTheme();
    const { isLoadingClasificatoria, clasificatoriasXJuez } = useClasificatoriaStore();



    return (

        <>
            <BackdropScreen cargando={isLoadingClasificatoria} titulo="Espere por favor, preparando reporte de clasificatoria." />
        

            <Grid container spacing={2} sx={{ minHeight: '100%', display: 'flex', flexDirection: 'row' }}>
            {clasificatoriasXJuez.map((ronda: any, rondaIndex: any) => (
                <Grid key={rondaIndex} item sx={{display:'flex', flexDirection:'column', alignItems:'start', 
                    height:'100%', justifyContent:'center'
                }}>
                {ronda.map((bateria: any, bateriaIndex: any) => (
                    <Grid key={bateriaIndex} item xs={12} sx={{mb:1, width:'100%'}}>
                        <AcordionScreen titulo={`${titulos[bateriaIndex] || bateriaIndex + 1} Serie`} margin={1.5} ancho={0} content>
                        <List sx={{mt:-1}}>
                            {bateria.map((user: any, index:any) => (
                            <React.Fragment key={user.id}>
                                {(index === 0) && <Divider sx={{pb:0, borderWidth:'1px', borderStyle:'solid'}}/>}
                                <ListItem sx={{background:(user.clasificado) ? theme.palette.primary.main 
                                    : (user.tiempo === 'No-Presento') ? 'red' : '', 
                                    color: (user.clasificado || user.tiempo === 'No-Presento') ? 'white' : '', 
                                    py:0.5, display:'flex', justifyContent:'center', flexDirection:'column', alignItems:'center'
                                }}>
                                <Typography variant="h1" sx={{ fontSize:14, 
                                    color:(user.clasificado || user.tiempo === 'No-Presento') ? 'white' : ''}}>
                                    {`${user.numero_competencia.numero_competencia} - ${user.deportista.nombre}`}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: 10, letterSpacing: -1 }}>
                                    {`${user.club_inscrito.entidad.nombre} ${user.tiempo ? ` - ${user.tiempo}` : ''}`}
                                </Typography>
                                </ListItem>
                                <Divider sx={{pb:0, borderWidth:'1px', borderStyle:'solid'}}/>
                            </React.Fragment>
                            ))}
                        </List>
                        </AcordionScreen>
                    </Grid>
                ))}
                </Grid>
            ))}
            </Grid>
        </>
    )
}
