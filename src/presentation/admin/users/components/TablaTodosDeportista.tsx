
import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Deportista } from "../../../../interfaces";

import { Checkbox, Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { AlertaInformativa, TooltipAndIcon } from "../../../components";
import { categoriaDeportista, getEnvVariables } from "../../../../helpers";
import { useDeportistaStore } from "../../../../store";


const { VITE_APP_PAGINADO: paginado } = getEnvVariables();






export const TablaTodosDeportista = ({ selected, setSelected, deportistas, chagePage, page }:any) => {


    const navigate = useNavigate();
    const { total } = useDeportistaStore();



    const handleSelectAllClick = useCallback((event:any) => {
        if (event.target.checked) {
            const newSelected = deportistas.map((p:any) => p.id);
            setSelected(newSelected);
        } else {
            setSelected([]);
        }
    }, []);



    const handleClick = useCallback((id:string) => {
        setSelected((items:any) => {
            const newSelected = items.includes(id) 
            ? items.filter((item:string) => item !== id) 
            : [...items, id];
            return newSelected;
        });
    }, []);


    const isSelected = useCallback( (id:string) => selected.includes(id), [selected]);



    const handleEditarInfo = (e:any, user:string, ruta:string) => {
        e.stopPropagation();
        navigate(`/admin/deportistas/${user}/${ruta}`);
    }


    

    return (
        <>
            {(deportistas.length > 0) 
            ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                    <TableContainer>
                        <Table sx={{minWidth:700, overflowX:'auto'}}>
                            <TableHead>
                                <TableRow>
                                    <TableCell padding="checkbox" style={{padding:4}}>
                                        <Checkbox color="secondary"
                                            indeterminate={ selected.length > 0 && selected.length < deportistas.length }
                                            checked={ deportistas.length > 0 && selected.length === deportistas.length }
                                            onChange={ handleSelectAllClick }
                                        />
                                    </TableCell>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Rama</TableCell>
                                    <TableCell>Edad</TableCell>
                                    <TableCell sx={{width:200}}>Profesores</TableCell>
                                    <TableCell sx={{width:200}}>Club</TableCell>
                                    <TableCell>Acción</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {deportistas.map((user: Deportista) => (
                                <TableRow key={user.id} onClick={(_) => handleClick(user.id)} >
                                    <TableCell padding="checkbox">  
                                        <Checkbox color="primary" checked={isSelected(user.id)} />
                                    </TableCell>
                                    <TableCell>{ user.nombre }</TableCell>
                                    <TableCell>{ user.deportista?.rama }</TableCell>
                                    <TableCell>{ categoriaDeportista(new Date(user.deportista?.fechaNacimiento)) } años</TableCell>
                                    <TableCell sx={{width:200}}>
                                        <Stack sx={{flexDirection:"row", width:'100%', justifyContent:'center', flexWrap:'wrap'}}>
                                        {(user?.deportista?.profesor.length > 0)
                                        ?   (user?.deportista?.profesor.map( (c: any) => (
                                            <React.Fragment key={c?.nombre}>
                                                <Chip label={`${c?.nombre}`} size="small" sx={{flexBasis: "calc(50% - 4px)",  maxWidth: "calc(50% - 4px)", 
                                                    overflow: "hidden", textOverflow:"ellipsis", margin:'2px'}}
                                                />
                                            </React.Fragment>)))
                                        :   <Chip label="Sin Datos" size="small" color="error"/>
                                        }
                                        </Stack>
                                    </TableCell>
                                    <TableCell sx={{ width: 200, minWidth: 200, maxWidth: 200}}>
                                        <Stack sx={{flexDirection:"row", width:'100%', justifyContent:'center', flexWrap:'wrap'}}>
                                            {(user.club.length > 0)
                                            ?   (user.club!.map( (c: any) => (
                                                <React.Fragment key={c?.nombre}>
                                                    <Chip label={`${c?.nombre}`} size="small" sx={{flexBasis: "calc(80% - 4px)",  maxWidth: "calc(80% - 4px)", 
                                                        overflow: "hidden", textOverflow:"ellipsis", margin:'2px'}} 
                                                    />
                                                </React.Fragment>)))
                                            :   <Chip label="Sin Datos" size="small" color="error"/>
                                            }
                                        </Stack>
                                    </TableCell>

                                    <TableCell>
                                        <TooltipAndIcon
                                            titulo='Editar Deportista'
                                            icono='editar'
                                            onClick={ (e:any) => handleEditarInfo(e, user.id, 'edit') }
                                        />
                                    </TableCell>

                                    
                                </TableRow >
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

            :   <AlertaInformativa titulo="No hay deportistas creados por el momento..."/>
            }
        </>
    )
}
