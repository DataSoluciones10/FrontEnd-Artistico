
import { Box, Button, Grid, Typography } from "@mui/material"
import { iconos } from "../../data"






export const DisenioConFuncion = ({ children, titulo ='', subtitulo=null, handleFuncion=null }:any) => {




    
    return (

        <Grid sx={{height:'calc(100% - 67px)', width:'100%', background:'white', p:4, mt:0.5}}>

            <Grid item xs={ 12 } sx={{ display:'flex', alignItems:'center', mb:2}}>
                <Typography variant='h4'>{ titulo }</Typography>

                <Box flex={ 1 } />

                <Button variant="contained" onClick={ handleFuncion }
                    sx={{ color: '#fff', ':hover': { opacity: 0.5 }, py:1 }}>
                    { iconos['plus'] }
                </Button>
            </Grid>


            {(subtitulo) &&
                <Grid container sx={{mb:2}}>
                    <Grid item xs={ 12 } sx={{display:'flex', alignItems:'center', color:'#8B8B8B'}}>
                        { iconos['settings'] }
                        <Typography variant='h5' ml={0.5}>{ subtitulo }</Typography>
                    </Grid>

                    <Grid item xs={12}>
                        <Box sx={{ mb:4, mt:1, height:"1.3px", background:"#8B8B8B", width:"100%" }} />
                    </Grid>
                </Grid>
            }


            <Grid item xs={12}>

                { children }

            </Grid>

        </Grid>

    )


}
