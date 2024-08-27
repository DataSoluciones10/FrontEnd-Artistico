

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import { DisenioPaginas } from "../../../layouts"
import { AlertaInformativa, TooltipAndIcon } from "../../../components";
import { useClubes } from "../../../../hooks";
import { Club } from "../../../../interfaces";





export const ListadoDeClubes = () => {


    const navigate = useNavigate();
    const { listadoClubes, clubes, total } = useClubes();


    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(20);


    useEffect(() => {
        listadoClubes();
    }, [])


    const handlePagination = (_:any, newPage:number) => {
        setPage(newPage - 1);
    }


    const handleEditarInfo = (id: string) => {
        navigate(`/admin/club/${id}/update`);
    }


    return (

        <DisenioPaginas titulo="Listado de Clubes" url="clubes/list" add={true}>

            {(clubes.length > 0) 
            ?   <>

                {/* <BuscarClienteScreen /> */}

                <Paper>
                    <TableContainer>
                        <Table sx={{ minWidth: 400 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Director</TableCell>
                                    <TableCell>Region</TableCell>
                                    <TableCell>Ciudad</TableCell>
                                    <TableCell>Estado</TableCell>
                                    <TableCell>Acción</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {clubes.map((c: Club) => (
                                <TableRow key={c.id}>
                                    <TableCell >{ c.nombre }</TableCell>
                                    <TableCell >{ c.director.nombre }</TableCell>
                                    <TableCell >{ c.departamento.name }</TableCell>
                                    <TableCell >{ c.ciudad.name }</TableCell>
                                    <TableCell >
                                        { (c.estado)
                                        ? <Chip label="Activo" color="success"/>
                                        : <Chip label="Inactivo" color="error"/>
                                        }
                                    </TableCell >
                                    <TableCell >

                                        <TooltipAndIcon 
                                            titulo='Editar Club'
                                            icono='editar'
                                            onClick={ () => handleEditarInfo(c.id!) }
                                        />

                                    </TableCell >
                                </TableRow >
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

                : <AlertaInformativa titulo="No Hay Clubes Creados Por Los Momentos..."/>

            }
        </DisenioPaginas>
    )
}
