
import { useNavigate, useParams } from "react-router-dom";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { TooltipAndIcon } from "../../../components";



export const TablaInscripcionClubEscuela = ({ club }:any) => {

    const { id } = useParams();
    const navigate = useNavigate();



    const handleNavegar = (url: string) => {
        navigate(url);
    }




    return (

        <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
            <TableContainer>
                <Table sx={{minWidth:700, overflowX:'auto'}}>
                    <TableHead>
                        <TableRow>
                            <TableCell>Entidad</TableCell>
                            <TableCell>Representante</TableCell>
                            <TableCell>Tipo</TableCell>
                            <TableCell>Invitado</TableCell>
                            <TableCell>Acción</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                    {club.map((ins: any) => (
                        <TableRow key={ins.id}>
                            <TableCell >{ ins.entidad.nombre }</TableCell>
                            <TableCell >{ins.entidad.director.nombre}</TableCell>
                            <TableCell>{ins.entidad.entidad}</TableCell>
                            <TableCell>{(ins.invitado) ? 'SI' : 'NO'}</TableCell>
                            <TableCell>
                                <TooltipAndIcon 
                                    titulo='Deportistas Inscritos'
                                    icono='deportistas'
                                    onClick={ () => handleNavegar(`/admin/temporada/${ins.id}/xclub`) }
                                />

                                <TooltipAndIcon 
                                    titulo='Abonos de Temporada'
                                    icono='pago'
                                    onClick={ () => handleNavegar(`/admin/abonos/${ins.id}/${id}`) }
                                />

                                <TooltipAndIcon
                                    titulo='Información de Entidad'
                                    icono='ver'
                                    onClick={ () => handleNavegar(`/admin/inscripcion/${ins.id}/detail`) }
                                />
                                
                            </TableCell >
                        </TableRow >
                    ))}
                    </TableBody>
                </Table>

            </TableContainer>
        </Paper>
    )
}
