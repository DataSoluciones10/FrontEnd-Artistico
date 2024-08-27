
import { Box, CircularProgress, Typography } from "@mui/material"


interface Props {
  titulo: string;
}



export const CargandoMedio = ({ titulo }:Props) => {

  return (
    
    <Box sx={{ display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'100%', height:'70vh' }}>
        <CircularProgress size="50px" />
        <Typography sx={{fontSize:18, mt:1, textAlign:'center'}} >{ titulo }</Typography>
    </Box>

  )


}
