
import { Box, Typography } from '@mui/material';



interface Props {
    titulo: String;
    imagen?: any;
}


export const AlertaConImagen = ({ titulo, imagen='' }: Props) => {



    return (

        <Box sx={{ display: 'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'100%', height:'60vh' }}>
            <Box sx={{width:{xs:'14%', sm:'7%'}}} >
                <img style={{width:'100%'}} src={imagen} alt="busqueda..." />
            </Box>
            <Typography sx={{fontSize:"18px", fontWeight:'light', color:'black', mt:-1}}>{ titulo }</Typography>
        </Box>

    )


}
