
import { Typography, Backdrop } from "@mui/material";
import CircularProgress from '@mui/material/CircularProgress';



interface Props {
    cargando: boolean;
    titulo: string;
    value?: number; 
}


export const BackdropScreen = ({ cargando, titulo }: Props) => {


    return (

            <Backdrop
                sx={{ color: 'white', zIndex: (theme) => theme.zIndex.drawer + 1, display: 'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0,0,0,0.9)' }} open={cargando}
            >
                <CircularProgress color="inherit" />
                <Typography sx={{fontSize:23, fontWeight:'bold', mt:2, textAlign:'center'}} >{ titulo }</Typography>
            </Backdrop>

    )




}
