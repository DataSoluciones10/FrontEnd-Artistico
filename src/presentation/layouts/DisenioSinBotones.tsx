
import React from "react";

import { Box, Grid, Typography } from "@mui/material"
import { iconos } from "../../data";






export const DisenioSinBotones = ({ children, titulo, subtitulo=null, }: any) => {


    return (

        // calc(100vh - 67px)
        <Grid sx={{minHeight:'100vh', width:'100%', background:'white', p:4, mt:0.5}}>

            <Grid item xs={12} sx={{display:'flex', alignItems:'center', justifyContent:'center', mb:4}}>
                <Typography variant='h1'>{ titulo }</Typography>
            </Grid>

            {
            (subtitulo) &&
            <Grid container>
                <Grid item xs={ 12 } sx={{display:'flex', alignItems:'center', justifyContent:'start'}}>
                    { React.cloneElement(iconos['setting'], {style:{ color:'#8B8B8B'} })}
                    <Typography variant='h5' ml={0.5} sx={{color:'#8B8B8B'}}>{ subtitulo }</Typography>
                </Grid>

                <Grid item xs={12}>
                    <Box sx={{ mb:3, mt:1, height:"1.3px", background:"#8B8B8B", width:"100%" }} />
                </Grid>
            </Grid>
            }


            <Grid item xs={12} sx={{height:'82%'}}>
                { children }
            </Grid>

            <Box sx={{height:50}} />
        </Grid>
    )

    
}
