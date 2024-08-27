
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Stack, Pagination } from "@mui/material";
import { Competencia } from "../../../../interfaces";
import { useCompetencias, useImagenes, useValidarRoles } from "../../../../hooks";
import { TooltipAndIcon } from "../../../components";






export const TablaCompetencias = () => {


    const navigate = useNavigate();
    const { isAdminRol } = useValidarRoles();
    const { toggleModalForm } = useImagenes();
    const { competencias, startCompenciaPorID, clearCompetencia } = useCompetencias();

    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(20);



    const handlePagination = (_:any, newPage:number) => {
        setPage(newPage - 1);
    }



    const handleNavegar = (url:string) => {
        navigate(`${url}`);
    }



    const handleEditarPDF = (id: string) => {
        clearCompetencia();
        startCompenciaPorID(id);
        toggleModalForm(true);
    }




    return (

        <>
        <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
            <TableContainer>
                <Table sx={{minWidth:700, overflowX:'auto'}}>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nombre</TableCell >
                            <TableCell>Representante</TableCell >
                            <TableCell>Nit</TableCell >
                            <TableCell>Telefono</TableCell >
                            <TableCell>Estado</TableCell >
                            <TableCell>Acción</TableCell >
                        </TableRow>
                    </TableHead>
                    <TableBody>
                    {competencias.map((c: Competencia) => (
                        <TableRow key={c.id}>
                            <TableCell >{ c.nombre }</TableCell>
                            <TableCell >{ c.representante?.nombre }</TableCell>
                            <TableCell >{ c.nit }</TableCell>
                            <TableCell >{ c.movil }</TableCell>
                            <TableCell >
                                { (c.estado)
                                ? <Chip label="Activo" color="success"/>
                                : <Chip label="Inactivo" color="error"/>
                                }
                            </TableCell >
                            <TableCell >

                                {(isAdminRol()) &&
                                <TooltipAndIcon 
                                    titulo='Editar Competencia'
                                    icono='editar'
                                    onClick={ () => handleNavegar(`/admin/competencia/${c.id!}/update`) }
                                />
                                }

                                <TooltipAndIcon
                                    titulo='Ver Temporadas'
                                    icono='ver'
                                    onClick={ () => handleNavegar(`/admin/competencia/${c.id!}/temporadas`) }
                                />

                                <TooltipAndIcon
                                    titulo='General Competencia'
                                    icono='estadistica'
                                    onClick={ () => handleNavegar(`/admin/competencia/${c.id!}/general`) }
                                />

                                <TooltipAndIcon 
                                    titulo='Imagen de PDF'
                                    icono='pdf'
                                    onClick={ () => handleEditarPDF(c.id!) }
                                />

                            </TableCell >
                        </TableRow >
                    ))}
                    </TableBody>
                </Table>

                <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                    <Pagination count={Math.ceil(competencias.length / rowsPerPage)} 
                        variant="outlined" page={page + 1} color="primary" 
                        onChange={ handlePagination } disabled={Math.ceil(competencias.length / rowsPerPage) === 1}
                    />
                </Stack>

            </TableContainer>
        </Paper>
        </>
    )
}
