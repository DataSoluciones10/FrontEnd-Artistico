
import { useState } from "react";
import { Box, CircularProgress, Grid, useMediaQuery } from "@mui/material"
import joy from '../../../assets/empresa/joy.png';




export const ImagenJoy = () => {


    const isSmallScreen = useMediaQuery('(max-width:600px)');
    const isLargeScreen = useMediaQuery('(min-width:961px)');
    const isMediumScreen = useMediaQuery('(min-width:601px) and (max-width:960px)');

    const [isLoaded, setIsLoaded] = useState(false);


    
    const handleImageLoad = () => {
        setIsLoaded(true);
    };



    let imageWidth;
    if (isSmallScreen) {
        imageWidth = '150px';
    } else if (isMediumScreen) {
        imageWidth = '210px';
    } else if (isLargeScreen) {
        imageWidth = '250px';
    }



    return (

        <Grid container sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>

            {(!isLoaded) &&
                <Box sx={{mb:7, mt:3, display:'flex', justifyContent:'center'}}>
                    <CircularProgress sx={{color: 'secondary.main' }} />
                </Box>
            }
            

            <Box sx={{display:'flex', justifyContent:'center'}}>
                <img src={joy} alt=""  onLoad={handleImageLoad} 
                    style={{width:imageWidth, display: isLoaded ? 'block' : 'none'}}
                />
            </Box>

        </Grid>


    )



}
