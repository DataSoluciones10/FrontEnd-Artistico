

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import { Usuario } from "../../../../interfaces";
import { DisenioPaginas } from "../../../layouts"
import { AlertaInformativa, CargandoMedio, TooltipAndIcon } from "../../../components";
import { useUsuarios } from "../../../../hooks";
import { useAuthStore } from "../../../../store";





export const ListadoUsuarios = () => {

    const navigate = useNavigate();
    const { listadoUsuarios, usuarios, isLoadingUsuario, total } = useUsuarios();
    const usuario = useAuthStore(state => state.usuario);
    const isAdmin = (usuario?.rol.nombre === 'SUPER_ROL');
    
    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(20);



    useEffect(() => {
        listadoUsuarios();
    }, [])


    const handlePagination = (_:any, newPage:number) => {
        setPage(newPage - 1);
    }

    
    const handleEditarInfo = (id: string) => {
        navigate(`/admin/user/${id}/update`);
    }


    if(isLoadingUsuario) {
        return (
            <DisenioPaginas titulo="Listado de Usuarios" url="user/create" add={true}>
                <CargandoMedio titulo="Cargando Usuarios..." />
            </DisenioPaginas>
        )
    }



    return (

        <DisenioPaginas titulo="Listado de Usuarios" url="user/create" add={true}>
            {
            (usuarios.length > 0) 
            ?   <>

                {/* <BuscarClienteScreen /> */}

                <Paper>
                    <TableContainer>
                        <Table sx={{ minWidth: 400 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Rol</TableCell>
                                    <TableCell>Telefono</TableCell>
                                    <TableCell>Estado</TableCell>
                                    {(isAdmin) && <TableCell>Acción</TableCell>}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {usuarios.map((user: Usuario) => (
                                <TableRow key={user.id}>
                                    <TableCell>{ user.nombre }</TableCell>
                                    <TableCell>{ user.rol.nombre }</TableCell>
                                    <TableCell>{ user.movil }</TableCell>
                                    <TableCell>
                                        { (user.estado)
                                        ? <Chip label="Activo" color="success"/>
                                        : <Chip label="Inactivo" color="error"/>
                                        }
                                    </TableCell >

                                    {(isAdmin) && 
                                    <TableCell>
                                        <TooltipAndIcon 
                                            titulo='Editar Usuario'
                                            icono='editar'
                                            onClick={ () => handleEditarInfo(user.id!) }
                                        />
                                    </TableCell>
                                    }
                                </TableRow>
                            ))}
                            </TableBody>
                        </Table>


                        <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                            <Pagination count={Math.ceil(total / rowsPerPage)} 
                                variant="outlined" page={page + 1} color="primary" 
                                onChange={ handlePagination } disabled={Math.ceil(total / rowsPerPage) === 1}
                            />
                        </Stack>

                    </TableContainer>
                </Paper>
                </>

                : <AlertaInformativa titulo="No Hay Usuarios Creados Por Los Momentos..."/>
            }
        </DisenioPaginas>
    )
}
