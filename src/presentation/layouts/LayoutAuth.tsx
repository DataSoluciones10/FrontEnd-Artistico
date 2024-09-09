
import { Divider, Grid, Typography } from '@mui/material';
import { ImagenJoy } from '../components';






export const LayoutAuth = ({ children, subtitle='' }: any) => {

    

    return (
        <Grid container spacing={ 0 } className='degradado'
            sx={{ width:'100%', minHeight: '100vh',  padding: 4, direction:"column", alignItems:"center", justifyContent:"center" }}
        >

            {/* xs={11} sm={8} md={5} */}
            <Grid item className='box-shadow' sx={{width:500, backgroundColor:'white', padding:3, borderRadius:2}}>
                
                {/* Componente de Imagen */}
                <ImagenJoy />

                <Divider sx={{mb:4, mt:1}}>
                    <Typography variant='body2' sx={{fontWeight:'bold'}} >{ subtitle }</Typography> 
                </Divider>
                
                { children }

            </Grid>
        </Grid>
    )
}
