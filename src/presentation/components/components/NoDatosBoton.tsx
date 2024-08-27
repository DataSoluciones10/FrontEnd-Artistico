
import { useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material"
import { iconos } from "../../../data";



interface Props {
    titulo: string;
    boton: string;
    url: string;
}



export const NoDatosBoton = ({ titulo, boton, url }: Props) => {

    const navigate = useNavigate();


    const handleCrearInfo = () => {
        navigate(url);
    }


    
    return (

        <Box sx={{ display: 'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'100%', height:'60vh' }}>
            <Button variant="contained" sx={{color:'white'}} startIcon={iconos['home']} onClick={ handleCrearInfo }>
                { boton }
            </Button>
            <Typography sx={{ fontSize:18, mt:1 }} >{ titulo }</Typography>
        </Box>

    )

}
