
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import { DisenioPaginas } from "../../../layouts"
import { AlertaInformativa, TooltipAndIcon } from "../../../components";
import { Roles } from "../../../../interfaces";
import { useSistema } from "../../../../hooks";




export const ListadoRoles = () => {


    const navigate = useNavigate();
    const { listadoRoles, roles } = useSistema();

    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(20);



    useEffect(() => {
        listadoRoles();
    }, [])



    const handlePagination = (_:any, newPage:number) => {
        setPage(newPage - 1);
    }


    
    const handleEditarInfo = (id: string) => {
        navigate(`/admin/rol/${id}/update`);
    }



    return (

        <DisenioPaginas titulo="Listado de Roles" url="rol/create" add={true}>
            {
            (roles.length > 0) 
            ?   <>

                <Paper>
                    <TableContainer>
                        <Table sx={{ minWidth: 400 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Rol</TableCell >
                                    <TableCell>Nombre</TableCell >
                                    <TableCell>Estado</TableCell >
                                    <TableCell>Acción</TableCell >
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {roles.map((c: Roles) => (
                                <TableRow key={c.id}>
                                    <TableCell >{ c.nombre }</TableCell>
                                    <TableCell >{ c.name }</TableCell>
                                    <TableCell >
                                        { (c.estado)
                                        ? <Chip label="Activo" color="success"/>
                                        : <Chip label="Inactivo" color="error"/>
                                        }
                                    </TableCell >
                                    <TableCell >

                                        <TooltipAndIcon 
                                            titulo='Editar Rol'
                                            icono='editar'
                                            onClick={ () => handleEditarInfo(c.id!) }
                                        />

                                    </TableCell >
                                </TableRow >
                            ))}
                            </TableBody>
                        </Table>


                        <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                            <Pagination count={Math.ceil(roles.length / rowsPerPage)} 
                                variant="outlined" page={page + 1} color="primary" 
                                onChange={ handlePagination } disabled={Math.ceil(roles.length / rowsPerPage) === 1}
                            />
                        </Stack>


                    </TableContainer>
                </Paper>
                </>

                : <AlertaInformativa titulo="No hay roles creados por el momento..."/>

            }
        </DisenioPaginas>
    )
}
