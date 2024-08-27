
import { useNavigate } from "react-router-dom";
import { Box, Button, Grid, Typography } from "@mui/material"
import { iconos } from '../../data/iconos-data';
import { LineaSeparadora } from "../components";






export const DisenioPaginas = ({ children, titulo, subtitulo=null, add=true, url, disabled=false }: any) => {


    const navigate = useNavigate();



    const handleGoRoute = () => {
        if(!isNaN(url)) {
            navigate(url * -1)
        }else {
            navigate(`/admin/${url}`)
        }
    }



    return (


        <Grid sx={{height:'calc(100% - 67px)', width:'100%', background:'white', p:4, mt:0.5}}>
            <Grid item xs={ 12 } sx={{ display:'flex', alignItems:'center', mb:2, height:'5%'}}>
                <Typography variant='h4'>{ titulo }</Typography>

                <Box flex={1} />
                {
                (add)
                ?   <Button variant="contained" color='secondary' disabled={disabled}
                        sx={{ color: '#fff', ':hover': { opacity: 0.5 }, py:1 }} onClick={ handleGoRoute }>
                        { iconos['plus'] }
                    </Button>
                :   <Button variant="contained" color='secondary'
                        sx={{ color: '#fff', ':hover': { opacity: 0.5 }, py:1 }} onClick={ handleGoRoute }>
                        { iconos['back'] } 
                    </Button>
                }
            </Grid>

            
            {(subtitulo) &&
            <Grid container>
                <Grid item xs={ 12 } sx={{display:'flex', alignItems:'center', justifyContent:'start', color:'#8B8B8B'}}>
                    { iconos['setting'] } 
                    <Typography variant='h5' sx={{color:'#8B8B8B'}} ml={0.5}>{ subtitulo }</Typography>
                </Grid>
                <LineaSeparadora top={1} />
            </Grid>
            }


            <Grid item xs={12} sx={{width:'100%', height:'92%'}}>
                { children }
            </Grid>
        </Grid>
    )

    
}
