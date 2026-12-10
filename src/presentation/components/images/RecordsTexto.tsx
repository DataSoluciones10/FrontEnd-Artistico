
import { useState } from "react";
import { Box, CircularProgress, Grid, useMediaQuery } from "@mui/material"
import records from '../../../assets/empresa/records.webp';



export const RecordsTexto = () => {


    const isSmallScreen = useMediaQuery('(max-width:600px)');
    const isLargeScreen = useMediaQuery('(min-width:961px)');
    const isMediumScreen = useMediaQuery('(min-width:601px) and (max-width:960px)');
    const [isLoaded, setIsLoaded] = useState(false);
    
    
    let imageWidth;
    if( isSmallScreen ) {
        imageWidth = '110px';
    } else if( isMediumScreen ) {
        imageWidth = '130px';
    } else if( isLargeScreen ) {
        imageWidth = '150px';
    }



    return (

        <Grid container sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>
            {(!isLoaded) &&
                <Box sx={{mb:7, mt:3, display:'flex', justifyContent:'center'}}>
                    <CircularProgress sx={{color: 'secondary.main' }} />
                </Box>
            }
            
            <Box sx={{display:'flex', justifyContent:'center'}}>
                <img src={records} alt=""  onLoad={() => setIsLoaded(true)} 
                    style={{width:imageWidth, display: isLoaded ? 'block' : 'none'}}
                />
            </Box>
        </Grid>


    )



}
