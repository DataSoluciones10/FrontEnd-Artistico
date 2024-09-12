
import { useNavigate } from "react-router-dom";

import { Usuario } from "../../../../interfaces";
import { Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { AlertaInformativa, TooltipAndIcon } from "../../../components";
import { getEnvVariables } from "../../../../helpers";
import { useUsuarios } from "../../../../hooks";
import { AuthService } from "../../../../services"

import Swal from "sweetalert2"
const { VITE_APP_PAGINADO: paginado } = getEnvVariables();





export const TablaUserAdmin = ({ usuarios, chagePage, page }:any) => {


    const navigate = useNavigate();
    const { total } = useUsuarios();;


    const handleEditarInfo = (id: string) => {
        navigate(`/admin/user/${id}/update`);
    }

    

    const handleResetPassword = async(id: string) => {
        const resp = await Swal.fire({
            title: 'Resetear Password',
            text: '¿Esta seguro de resetear este password.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await AuthService.resetPassword(id);
            if( resp ){
                Swal.fire('Exitoso', `Tu nuevo password es: ${resp}`, 'success');
            }
        }
    }



    return (
        <>
            {(usuarios.length > 0) 
            ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{ minWidth: 400 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Rol</TableCell>
                                    <TableCell>Admin</TableCell>
                                    <TableCell>Estado</TableCell>
                                    <TableCell>Acción</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {usuarios.map((user: Usuario) => (
                                <TableRow key={user.id}>
                                    <TableCell>{ user.nombre }</TableCell>
                                    <TableCell>{ user.rol.nombre }</TableCell>
                                    <TableCell>{ (user.admin) ? user.admin.nombre : 'No-Aplica' }</TableCell>
                                    <TableCell>
                                        { (user.estado)
                                        ? <Chip label="Activo" color="success"/>
                                        : <Chip label="Inactivo" color="error"/>
                                        }
                                    </TableCell>
                                    <TableCell>
                                        <TooltipAndIcon
                                            titulo='Editar Usuario'
                                            icono='editar'
                                            onClick={ () => handleEditarInfo(user.id!) }
                                        />

                                        <TooltipAndIcon 
                                            titulo='Resetear Password'
                                            icono='password'
                                            onClick={ () => handleResetPassword(user.id!) }
                                        />
                                    </TableCell>
                                </TableRow>
                            ))}
                            </TableBody>
                        </Table>


                        <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                            <Pagination count={Math.ceil(total / +paginado)} disabled={Math.ceil(total / +paginado) === 1}
                                variant="outlined" page={page + 1} color="primary" 
                                onChange={ (_, newValor) => chagePage(newValor) } 
                            />
                        </Stack>

                    </TableContainer>
                </Paper>

            :   <AlertaInformativa titulo="No hay usuarios creados por el momento..."/>
            }
        </>
    )
}
