
import { Box, Divider, Grid, Typography, useMediaQuery } from '@mui/material';
import joy from '../../assets/empresa/joy-verde.png';




export const LayoutAuth = ({ children, subtitle='' }: any) => {

    

    const isSmallScreen = useMediaQuery('(max-width:600px)');
    const isMediumScreen = useMediaQuery('(min-width:601px) and (max-width:960px)');
    const isLargeScreen = useMediaQuery('(min-width:961px)');



    let imageWidth;
    if (isSmallScreen) {
        imageWidth = '150px';
    } else if (isMediumScreen) {
        imageWidth = '210px';
    } else if (isLargeScreen) {
        imageWidth = '250px';
    }



    return (
        
        <Grid container spacing={ 0 } className='degradado'
            sx={{ width:'100%', minHeight: '100vh',  padding: 4, direction:"column", alignItems:"center", justifyContent:"center" }}
        >

            {/* xs={11} sm={8} md={5} */}
            <Grid item className='box-shadow' sx={{width:500, backgroundColor:'white', padding:3, borderRadius:2}}>
                
                <Box sx={{my:1, display:'flex', justifyContent:'center'}}>
                    <img src={joy} alt="" style={{width:imageWidth}} />
                </Box>

                <Divider sx={{mb:4, mt:1}}>
                    <Typography variant='body2' color="text.secondary" >{ subtitle }</Typography> 
                </Divider>
                
                { children }

            </Grid>
        </Grid>

    )
}
