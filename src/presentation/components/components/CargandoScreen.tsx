
import { Box, CircularProgress, Typography } from "@mui/material";



export const CargandoScreen = ({ titulo, color='black' }: any) => {


    return (

        <Box sx={{ display: 'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'100%', height:'100vh' }}>
            <CircularProgress size="50px" />
            <Typography sx={{fontSize:23, mt:2, color:color, textAlign:'center'}} >{ titulo }</Typography>
        </Box>

    )

}
