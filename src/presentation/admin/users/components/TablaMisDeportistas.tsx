
import React, { useCallback } from "react"
import { Deportista } from "../../../../interfaces"

import { Checkbox, Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import { AlertaInformativa } from "../../../components"
import { categoriaDeportista, getEnvVariables } from "../../../../helpers"
import { useAuthStore, useDeportistaStore } from "../../../../store"
import { AccionesDeportistas } from "./AccionesDeportistas"



const { VITE_APP_PAGINADO: paginado } = getEnvVariables();




export const TablaMisDeportistas = ({ selected, setSelected, deportistas, chagePage, page }:any) => {


    const usuario = useAuthStore(state => state.usuario);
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
                                    <TableCell>Patin</TableCell>
                                    <TableCell>Profesores</TableCell>
                                    {(usuario!.rol.nombre !== 'PROFESOR_ROL') &&
                                        <TableCell>Acción</TableCell>
                                    }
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
                                    <TableCell>{ user.deportista?.patin }</TableCell>
                                    <TableCell>
                                        <Stack className="stack-club" spacing={1}>
                                        {(user.deportista?.profesor.length > 0)
                                        ?   (user.deportista?.profesor!.map( (c: any) => (
                                            <React.Fragment key={c?.nombre}>
                                                <Chip label={`${c?.nombre}`} size="small"/>
                                            </React.Fragment>)))
                                        :   <Chip label="Sin Datos" size="small" color="error"/>
                                        }
                                        </Stack>
                                    </TableCell>

                                    {(usuario!.rol.nombre !== 'PROFESOR_ROL') &&
                                        <AccionesDeportistas user={user} />
                                    }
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
