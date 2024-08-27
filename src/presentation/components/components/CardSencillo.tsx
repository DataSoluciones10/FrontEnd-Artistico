
import React from "react";

import { Avatar, Button, Card, CardActionArea, CardActions, CardContent, Grid, Typography } from "@mui/material"
import { iconos } from "../../../data"





export const CardSencillo = ({ item, handleAction, handleFuncion }:any) => {


    return (


        <Grid item xs={12} sm={6} md={4} lg={3}>
            <Card sx={{width:'100%', borderRadius:'15px'}}>
                <CardActionArea sx={{borderRadius:'0px'}} onClick={ (e) => { handleAction(item.id); e.stopPropagation() }}>
                    <CardContent sx={{ display:'flex', justifyContent:'center', mb:-2}}>
                        <Avatar sx={{bgcolor:(item.estado) ? 'secondary.main' : '', width:120, height:120 }}>
                            {React.cloneElement(iconos['competencia'], {style:{fontSize:70} })}
                        </Avatar>
                    </CardContent>
                    <CardContent >
                        <Typography variant="h3" sx={{textAlign:'center'}}>{ item.nombre }</Typography>
                    </CardContent>
                </CardActionArea>

                <CardActions sx={{mt:-0.3, display:'flex', justifyContent:'center'}}>
                    <Button variant="contained" sx={{ borderRadius:3, }}
                        onClick={(e) => { handleFuncion(e, item); e.stopPropagation() }}>
                        {(item.estado) ? 'Desactivar' : 'Activar'}
                    </Button>
                </CardActions>
            </Card>
        </Grid>



    )

}
