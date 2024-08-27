
import { Badge, Box, Divider, Grid, Stack, Typography } from '@mui/material';
import { getEnvVariables } from '../../../../helpers';

const { VITE_APP_API_URL: url } = getEnvVariables();





export const TarjetasCompetenciaTiempoReal = ({ deportista, numero }:any) => {


    
    const numeros = [1, 2, 3];
    // const colores:any = {
    //     1: 'rgba(169, 139, 0, 0.9)', 
    //     2:'rgba(128, 128, 128, 0.9)', 
    //     3:'rgba(184, 115, 51, 0.9)',
    // };


    return (

        <Grid item sx={{width:'100%'}}>
        <Box sx={{ position: 'relative', width: '100%' }}>

            <Badge badgeContent={deportista.faltas.length} color="secondary" 
                sx={{position:'absolute', top:5, right:0, 
                    '& .MuiBadge-badge': { backgroundColor: 'red', color: 'white', fontSize: '0.80rem', 
                    p:0.5, height: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace:'nowrap'} 
                }} 
            />
            <Stack sx={{background:(numeros.includes(numero)) ? 'rgba(31, 73, 215 , 0.7)' : 'rgba(0, 0, 0, 0.6)'}}>
                <Box sx={{display:'flex', justifyContent:'space-between', alignItems:'center', height:'60px'}}>
                    <Box className="numero-tarjeta">
                        <Typography className='num'>{ numero }</Typography>
                    </Box>
                    
                    <Box className="tiempo-tarjeta">
                        <Typography className='tiempo'>{ deportista.tiempo }</Typography>
                        <Typography className='tiempo'>{ deportista.numero_competencia.numero_competencia }</Typography>
                    </Box>

                    <Divider orientation="vertical" sx={{background:'white'}} />

                    <Box className="datos-tarjeta">
                        <Typography className='deportista'>
                            Nombre { deportista.deportista.nombre }
                        </Typography>
                        <Typography sx={{fontSize:'11px'}}>
                            { deportista.club_inscrito.entidad.nombre }
                        </Typography>
                    </Box>

                    <Divider orientation="vertical" sx={{background:'white'}} />
                        <Box className="avatar-tarjeta">
                            <img src={`${url}/uploads/deportistas/${deportista.deportista!.img ?? 'xxxxx'}`}
                                style={{width:'100%', height:'100%', objectFit:'cover'}}
                            />
                        </Box>
                        {/* <Box className="avatar-tarjeta">
                            <Avatar src={`${url}/uploads/deportistas/${deportista.deportista!.img ?? 'xxxxx'}`}
                                sx={{width:60, height:60, textAlign:'right'}} 
                            />
                        </Box> */}
                </Box>
            </Stack>
        </Box>
        </Grid>
    )

}
