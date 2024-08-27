
import { Card, CardActionArea, CardContent, Grid, Typography } from "@mui/material";
import { DisenioSinBotones } from "../../../layouts";

import youtube from '../../../../assets/iconos/youtube.png';






export const TutorialesJoySports = () => {


    const data = [
        {key: 1, titulo: 'Creación y Acceso de Perfil', url:'https://youtu.be/Fb5-byXTE0I'},
        {key: 2, titulo: 'Ajusta tu Perfil', url:'https://youtu.be/b_YhxWc0YiM'},
        {key: 3, titulo: 'Inscripción de Deportistas 1 a 1', url:'https://youtu.be/cE8nBqe_DIY'},
        {key: 4, titulo: 'Inscripción Masiva de Deportistas', url:'https://youtu.be/EX02MLbkuUE'},
        {key: 5, titulo: 'Inscripción a Competencias', url:'https://youtu.be/lChG32p9eXI'},
    ]
    


    const handleNavegar = (url:string) => {
        window.open(url, '_blank');
    }



    
    return (

        <DisenioSinBotones titulo="Tutoriales">
            <Grid container spacing={3} sx={{mt:1}}>
                {data.map( item => (
                    <Grid key={item.key} item xs={6} sm={4} md={3} lg={2.4}>
                        <Card elevation={3} sx={{width:'100%', textAlign:'center', borderRadius:'20px', height:'100%'}}>
                            <CardActionArea sx={{height:'100%', py:1}} onClick={ () => handleNavegar(item.url) }>
                                <CardContent>
                                    <img src={youtube} alt={item.titulo} style={{width: '60px', height: 'auto', marginBottom: '5px'}} />
                                    <Typography variant="h3" gutterBottom>
                                        {item.titulo}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </DisenioSinBotones>

    )


}
