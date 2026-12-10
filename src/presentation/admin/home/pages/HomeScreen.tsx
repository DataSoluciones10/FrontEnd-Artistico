
import { Box, Grid } from '@mui/material';
import records from '../../../../assets/empresa/records.webp';





export const HomeScreen = () => {

    return (

        <Grid container sx={{background:'white', height:'100%', p:4, width:'100%', display:'flex', justifyContent:'center', alignItems: 'center' }}>
            <Box
                sx={{
                    width:'60%', maxWidth: 520,
                    backgroundImage: `url(${records})`,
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
