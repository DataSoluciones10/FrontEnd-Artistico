
import { Box, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';






export const TablaResulPruebasXEntidad = ({ pruebas }:any) => {
    

    return (
        <>
        <Grid container sx={{justifyContent:'center'}}>
            <Typography variant='h2' sx={{mb:1, mt:2}}>{pruebas.tipoPrueba}</Typography>
        </Grid>
        
        <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
            <TableContainer>
                <Table sx={{minWidth:700, overflowX:'auto'}}>
                    <TableHead>
                        <TableRow>
                            {/* <TableCell>Puntos</TableCell> */}
                            <TableCell>Medalla</TableCell>
                            <TableCell>Posición</TableCell>
                            <TableCell>Numero</TableCell>
                            <TableCell>Deportista</TableCell>
                            <TableCell>Rama</TableCell>
                            <TableCell>Categoria</TableCell>
                            <TableCell>Tiempo</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {pruebas.pruebas.map( (item: any) => (
                            <TableRow key={item.id} className={`${(item.medalla) ? item.medalla.toLowerCase() : ''}`}>
                                {/* <TableCell>{ item.puntos }</TableCell> */}
                                <TableCell>{(item.medalla) ? item.medalla : 'NO'}</TableCell>
                                <TableCell>{ item.posicion }</TableCell>
                                <TableCell>{ item.numero_competencia.numero_competencia }</TableCell>
                                <TableCell>{ item.deportista.nombre }</TableCell>
                                <TableCell>{ item.rama }</TableCell>
                                <TableCell>{ item.categoria }</TableCell>
                                <TableCell>{ item.tiempo }</TableCell>
                            </TableRow >
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>


        <Box sx={{height:'40px'}}></Box>

        </>
    )
}
