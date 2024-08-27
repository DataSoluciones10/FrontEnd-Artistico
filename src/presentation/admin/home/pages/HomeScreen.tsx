
import { Box, Grid } from '@mui/material';
import joy from '../../../../assets/empresa/joy-verde.png';





export const HomeScreen = () => {

    return (

        <Grid container sx={{background:'white', height:'100%', p:4, width:'100%', display:'flex', justifyContent:'center', alignItems: 'center' }}>
            <Box
                sx={{
                    width:'80%',
                    backgroundImage: `url(${joy})`,
                    backgroundSize: 'contain', 
                    backgroundRepeat: 'no-repeat', 
                    backgroundPosition: 'center', 
                    height: '90%', 
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'column',
                }}
            />
        </Grid>
        
    )
}
