
import React, { useState } from "react";

import { Button, Card, CardActionArea, CardContent, Divider, Grid, List, ListItem, TextField, Typography } from "@mui/material"
import { AlertaInformativa } from "../../../components";
import { iconos } from "../../../../data";

import Swal from "sweetalert2";
const titulos = ["Primera", "Segunda", "Tercera", "Cuarta", "Quinta", "Sexta", "Séptima", "Octava", "Novena", "Décima"];





export const GeneracionBaterias = ({ funcion }:any) => {


    const [cantidad, setCantidad] = useState<string>('');
    const [baterias, setBaterias] = useState<any>([])
    const [cargando, setCargando] = useState(false);
        



    const handleGenerarInfo = async() => {
        if( !cantidad ) { return Swal.fire('Error', 'Debes poner la cantidad por grupo de bateria.', 'error') }
        setCargando(true);
        const respuesta = await funcion(cantidad);
        setCargando(false);
        setBaterias([...respuesta]);
    }




    return (

        <Grid container>
            <Grid container sx={{mb:5}} spacing={{xs:2, sm:5}}>
                <Grid item xs={12} sm={6}>
                    <TextField
                        label="Cantidad X Grupo" 
                        type="number" 
                        placeholder='Cantidad X Grupo' 
                        fullWidth
                        name="cantidad"
                        value={ cantidad }
                        onChange={ ({ target }) => setCantidad(target.value) }
                        size='small'
                    />
                </Grid>

                <Grid item xs={12} sm={6} sx={{textAlign:'right'}}>
                    <Button variant="contained" fullWidth sx={{color:'white'}} startIcon={ iconos['grupo']} onClick={ handleGenerarInfo } disabled={cargando}>
                        Generar Series
                    </Button>
                </Grid>
            </Grid>

            {(baterias.length > 0)
            ?   <Grid container spacing={3}>
                    {baterias?.map( (items:any, index:any) => (
                        <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
                            <Card sx={{width:'100%', pb:0}}>
                            <CardActionArea>
                                <CardContent sx={{ pb: 0 }}>
                                    <Typography variant="h3" sx={{textAlign:'center', mb:1, fontSize:16}}>
                                        {titulos[index] || index + 1} Bateria
                                    </Typography>
                                    <List>
                                        {items.map( (item:any) => (
                                            <React.Fragment key={item.id}>
                                                <ListItem sx={{
                                                    py:0.5,
                                                    display:'flex', justifyContent:'center', flexDirection:'column', alignItems:'center'
                                                }}>
                                                    <Typography variant="h1" sx={{fontSize:15}}>
                                                        {`${item.numero_competencia.numero_competencia} - ${item.deportista.nombre}`}
                                                    </Typography>
                                                    <Typography variant="body2" sx={{fontSize:11, letterSpacing:-1}}>
                                                        {`${item.tiempo ? `${item.tiempo} - ` : ''}${item.club_inscrito.entidad.nombre}`}   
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
