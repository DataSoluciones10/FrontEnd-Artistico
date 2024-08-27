
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Box, Button, Grid, Typography } from "@mui/material"
import { useClubes } from "../../hooks";
import { iconos } from "../../data";
import { LineaSeparadora } from "../components";






export const DisenioPaginaClub = ({ children, titulo, subtitulo=null, add=true, url }: any) => {


    const navigate = useNavigate();
    const { startClubPorDirector, clearActiveClub } = useClubes();


    useEffect(() => {
        startClubPorDirector();
        return () => clearActiveClub();
    }, [])

    

    const handleGoRouteListados = () => {
        navigate(`${url}`)
    }


    const handleGoRoute = () => {
        navigate(`${url}`)
    }



    return (


        <Grid sx={{height:'calc(100% - 67px)', width:'100%', background:'white', p:4, mt:0.5}}>

            <Grid item xs={ 12 } sx={{display:'flex', alignItems:'center', mb:4}}>
                <Typography variant='h4'>{ titulo }</Typography>
                <Box flex={ 1 } />

                {
                (add)
                ?   <Button variant="contained" color='secondary'
                        sx={{ color: '#fff', ':hover': { opacity: 0.5 }, py:1 }} onClick={ handleGoRoute }>
                        { iconos['plus'] }
                    </Button>
                :   <Button variant="contained" color='secondary'
                        sx={{ color: '#fff', ':hover': { opacity: 0.5 }, py:1 }} onClick={ handleGoRouteListados }>
                        { iconos['back'] } 
                    </Button>
                }
            </Grid>

            {
            (subtitulo) &&
            <Grid container>
                <Grid item xs={ 12 } sx={{ display:'flex', alignItems:'start',  color:'#8B8B8B'}}>
                    { iconos['setting'] } 
                    <Typography variant='h5' ml={0.5} sx={{color:'#8B8B8B'}}>{ subtitulo }</Typography>
                </Grid>

                <LineaSeparadora />
            </Grid>
            }


            <Grid item xs={12}>
                { children }
            </Grid>
        </Grid>
    )

    
}
