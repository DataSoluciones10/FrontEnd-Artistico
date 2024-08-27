
import React, { useEffect } from "react";
import { Card, CardActionArea, CardContent, Divider, Grid, List, ListItem, Typography } from "@mui/material";
import { useClasificatoriaStore } from "../../../../store";
import { AlertaInformativa } from "../../../components";
import { useComponeteTemporadas } from "../../../../hooks";

const titulos = ["Primera", "Segunda", "Tercera", "Cuarta", "Quinta", "Sexta", "Séptima", "Octava", "Novena", "Décima"];





export const GruposDeClasificatoria = ({ id }:any) => {


    const { clasificatorias, startListadoClasificatoriaXRondas, limpiarListadoClasificatorias } = useClasificatoriaStore();
    const { categoriaTem } = useComponeteTemporadas();

    

    useEffect(() => {
        if( id ) { startListadoClasificatoriaXRondas(id) }
        return () => limpiarListadoClasificatorias();
    }, [id]);




    return (

        <Grid container>
            {(clasificatorias.length > 0)
            ?   <Grid container spacing={3}>

                    <Grid item xs={12} sx={{textAlign:'center', my:1}}> 
                        <Typography variant="h4">{`Ronda ${categoriaTem?.ronda_activa}`}</Typography>
                    </Grid>

                    {clasificatorias.map( (items:any, index:any) => (
                    <Grid item key={index + 1} xs={12} sm={6} md={4} lg={3}>
                        <Card sx={{width:'100%', pb:0}}>
                        <CardActionArea>
                            <CardContent sx={{ pb: 0 }}>
                                <Typography variant="h3" sx={{textAlign:'center', mb:1, fontSize:16}}>
                                    {titulos[index] || index + 1} Serie
                                </Typography>
                                <List>
                                    {items.map( (item:any) => (
                                    <React.Fragment key={item.id}>
                                        <ListItem sx={{ py:0.5, display:'flex', justifyContent:'center', 
                                            flexDirection:'column', alignItems:'center'}}>
                                            <Typography variant="h1" sx={{fontSize:15}}>
                                                {`${item.numero_competencia.numero_competencia} - ${item.deportista.nombre}`}
                                            </Typography>
                                            <Typography variant="body2" sx={{fontSize:11, letterSpacing:-1}}>
                                                {`${item.club_inscrito.entidad.nombre} ${item.tiempo ? ` - ${item.tiempo}` : ''}`}
                                            </Typography>
                                        </ListItem>
                                        <Divider sx={{pb:0}} />
                                    </React.Fragment>
                                    ))}
                                </List>
                            </CardContent>
                        </CardActionArea>
                        </Card>
                    </Grid>
                    ))}
                </Grid>
            :   <AlertaInformativa titulo="No hay baterias por el momento..."/>
            }
        </Grid>
    )
}
