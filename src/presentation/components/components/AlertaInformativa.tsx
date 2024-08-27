


import { Alert, AlertTitle, Box } from '@mui/material'


interface Props {
    titulo: String;
    subtitulo?: String;
}


export const AlertaInformativa = ({ titulo, subtitulo=""}: Props) => {



    return (

        <Box sx={{ display: 'flex', justifyContent:'center', width:'100%' }}>
            <Alert severity="info" sx={{width:'100%', display:'flex', justifyContent:'center', alignItems:'center'}}>
                <AlertTitle sx={{fontSize:"18px", mt:1, textAlign:'center'}}>{ titulo }</AlertTitle>
                { subtitulo }
            </Alert>
        </Box>

    )


}
