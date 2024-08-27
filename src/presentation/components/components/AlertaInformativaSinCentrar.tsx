


import { Alert, AlertTitle, Box } from '@mui/material'


interface Props {
    titulo: String;
    subtitulo?: String;
}


export const AlertaInformativaSinCentrar = ({ titulo, subtitulo=""}: Props) => {



    return (

        <Box sx={{ display: 'flex', flexDirection:'column',  width:'100%', height:'60vh' }}>
            <Alert severity="info" sx={{width:'100%', display:'flex', justifyContent:'center', alignItems:'center'}}>
                <AlertTitle sx={{fontSize:"18px", mt:1}}>{ titulo }</AlertTitle>
                { subtitulo }
            </Alert>
        </Box>

    )


}
