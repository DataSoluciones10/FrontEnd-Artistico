
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Checkbox, Chip, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material"
import { TooltipAndIcon } from "../../../components"
import { useUsuarios } from "../../../../hooks";
import { ambos, minimoItems } from "../../../../helpers";





export const TablaDeArbitros = ({ selected, setSelected, form }:any) => {


    const navigate = useNavigate();
    const { arbitros } = useUsuarios();


    useEffect(() => {
        form.setFieldValue('arbitros', selected);
    }, [selected]);



    
    const handleEditarInfo = (e:any, id:string) => {
        e.stopPropagation();
        navigate(`/admin/arbitros/${id}/update`);
    }


    const handleSelectAllClick = ( event:any ) => {
        if (event.target.checked) {
            const newSelected = arbitros.map( (p:any) => p );
            setSelected(newSelected);
            return;
        }
        setSelected([]);
    };



    const handleClick = (name:any) => {
        let updatedSelected:any = [...selected];
        const index = updatedSelected.findIndex((item:any) => item.id === name.id);
        if (index !== -1) {
            updatedSelected.splice(index, 1);
        } else {
            updatedSelected.push(name);
        }
        setSelected(updatedSelected);
    };



    const isSelected = ( name:any ) => {
        return selected.some( (item:any) => item.id === name.id );
    };



    return (


        <Grid item sx={{mt:4, width:'100%'}}>
            <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}> 
                        <TableHead>
                            <TableRow>
                                <TableCell padding="checkbox">
                                    <Checkbox color="info"
                                        indeterminate={ selected.length > 0 && selected.length < arbitros.length }
                                        checked={ arbitros.length > 0 && selected.length === arbitros.length }
                                        onChange={ handleSelectAllClick }
                                    />
                                </TableCell>
                                <TableCell>Nombre</TableCell>
                                <TableCell>Telefono</TableCell>
                                <TableCell>Competencia</TableCell>
                                <TableCell>Patin</TableCell>
                                <TableCell>Estado</TableCell>
                                <TableCell>Acción</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            { arbitros.map( (c:any) => (
                                <TableRow hover tabIndex={-1} key={c.id} onClick={ (_) => handleClick(c)} 
                                    sx={{padding:0}}
                                >
                                    <TableCell padding="checkbox">
                                        <Checkbox color="primary" checked={isSelected(c)} />
                                    </TableCell>

                                    <TableCell >{ c.nombre }</TableCell>
                                    <TableCell >{ c.movil }</TableCell>
                                    <TableCell >
                                        { (c.asignacion_arbitro?.competencia?.nombre) 
                                        ?   c.asignacion_arbitro.competencia.nombre
                                        :   <Chip label="Sin Datos" size="small" color="error"/>
                                        }
                                    </TableCell>
                                    <TableCell >
                                        { (c.asignacion_arbitro?.patin) 
                                        ?   c.asignacion_arbitro.patin
                                        :   <Chip label="Sin Datos" size="small" color="error"/>
                                        }
                                    </TableCell>
                                    <TableCell >
                                        { (c.estado)
                                        ? <Chip label="Activo" color="success"/>
                                        : <Chip label="Inactivo" color="error"/>
                                        }
                                    </TableCell >
                                    <TableCell >
                                        <TooltipAndIcon 
                                            titulo='Editar Competencia'
                                            icono='editar'
                                            onClick={ (e:any) => handleEditarInfo(e, c.id!) }
                                        />
                                    </TableCell >
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>


            {(selected.length > 0) &&
            <Grid item xs={12} sx={{mb:2}}>
                <form.Field name="arbitros" validators={ambos(minimoItems(1, 'Debe seleccionar por lo menos un arbitro'))}>
                    {(field:any) => field.state.meta.isTouched && field.state.meta.errors[0] && (
                        <Typography  className='error-message'>
                            {field.state.meta.errors[0]}
                        </Typography>   
                    )}
                </form.Field>
            </Grid>
            }
        </Grid>
    )
}
