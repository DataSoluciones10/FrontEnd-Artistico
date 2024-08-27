
import React, { useEffect, useState } from "react";

import { Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import { Usuario } from "../../../../interfaces";
import { DisenioPaginas } from "../../../layouts"
import { AlertaInformativa, CargandoMedio, TooltipAndIcon } from "../../../components";
import { useUsuarios } from "../../../../hooks";
import { useNavigate } from "react-router-dom";





export const MisProfesores = () => {


    const navigate = useNavigate();
    const { profesores, isLoadingProfesor, misProfesores } = useUsuarios();

    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(20);


    const handlePagination = (_:any, newPage:number) => {
        setPage(newPage - 1);
    }


    useEffect(() => {
        misProfesores();
    }, [])



    const handleEditarInfo = (id:string) => {
        navigate(`/admin/profesor/${id}/update`);
    }
    


    if(isLoadingProfesor) {
        return (
            <DisenioPaginas titulo="Listado de Profesores" url="profesor/create" add={true}>
                <CargandoMedio titulo="Cargando Profesores..." />
            </DisenioPaginas>
        )
    }



    return (
        <DisenioPaginas titulo="Listado de Profesores" url="profesor/create" add={true}>
            {(profesores.length > 0) 

            ?   <>
                {/* <BuscarClienteScreen /> */}
                <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{minWidth:700, overflowX:'auto'}}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Telefono</TableCell>
                                    <TableCell>Organizació<nav></nav></TableCell>
                                    <TableCell>Estado</TableCell>
                                    <TableCell>Acción</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {profesores.map((user: Usuario) => (
                                <TableRow key={user.id}>
                                    <TableCell >{ user.nombre }</TableCell>
                                    <TableCell >{ user.movil }</TableCell>
                                    <TableCell>
                                        <Stack className="stack-club" spacing={1}>
                                            {user.club!.map( (c: any) => (
                                            <React.Fragment key={c.nombre}>
                                                <Chip label={`${c.nombre}`} size="small"/>
                                            </React.Fragment>
                                            ))}
                                        </Stack>
                                    </TableCell>
                                    <TableCell >
                                        { (user.estado)
                                        ? <Chip label="Activo" color="success"/>
                                        : <Chip label="Inactivo" color="error"/>
                                        }
                                    </TableCell >
                                    <TableCell >

                                        <TooltipAndIcon
                                            titulo='Editar Profesor'
                                            icono='editar'
                                            onClick={ () => handleEditarInfo(user.id!) }
                                        />

                                    </TableCell >
                                </TableRow >
                            ))}
                            </TableBody>
                        </Table>


                        <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                            <Pagination count={Math.ceil(profesores.length / rowsPerPage)} 
                                variant="outlined" page={page + 1} color="primary" 
                                onChange={ handlePagination } disabled={Math.ceil(profesores.length / rowsPerPage) === 1}
                            />
                        </Stack>

                    </TableContainer>
                </Paper>
                </>

                : <AlertaInformativa titulo="No hay profesores creados por el momentos..."/>

            }
        </DisenioPaginas>
    )
}
