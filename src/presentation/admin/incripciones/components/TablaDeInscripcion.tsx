
import { useCallback } from "react";

import { Checkbox, Grid, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { ambos, categoriaDeportista, minimoItems } from "../../../../helpers";
import { useDeportistaStore } from "../../../../store";






export const TablaDeInscripcion = ({ selected, setSelected, form, deportistas, chagePage, page }:any) => {


    const { total } = useDeportistaStore();


    const handleSelectAllClick = useCallback((event:any) => {
        if (event.target.checked) {
            const newSelected = deportistas.map((p:any) => p);
            form.setFieldValue('deportistas', newSelected);
            setSelected(newSelected);
        } else {
            setSelected([]);
            form.setFieldValue('deportistas', []);
        }
    }, [deportistas, form, setSelected]);



    const handleClick = useCallback((name:any) => {
        setSelected((prevSelected:any) => {
            const newSelected = prevSelected.some((item:any) => item.id === name.id)
                ? prevSelected.filter((item:any) => item.id !== name.id)
                : [...prevSelected, name];

            form.setFieldValue('deportistas', newSelected);
            return newSelected;
        });
    }, [form]);
    



    return (

        <form.Field name="deportistas" validators={ambos(minimoItems(1, 'Debe seleccionar por lo menos un deportista'))}>
        {(field:any) => {
        const error = field.state.meta.isTouched && field.state.meta.errors[0];
        return (
        <Grid item sx={{width: '100%'}}> 
            <Grid item xs={12}>
                {error && (
                <Typography  className='error-message'>
                    {error}
                </Typography>
                )}
            </Grid>

            <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                <TableContainer sx={{border: error ? '2px solid red' : ''}}>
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
                                <TableCell>Categoria</TableCell>
                                <TableCell>Rama</TableCell>
                                <TableCell>Patin</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            { deportistas.map( (d: any) => (
                                <TableRow hover tabIndex={-1} key={d.id} onClick={(_) => handleClick(d)} 
                                    sx={{padding:0}}
                                >
                                    <TableCell padding="checkbox">
                                        <Checkbox color="primary" checked={selected.some((item:any) => item.id === d.id )} />
                                    </TableCell>
                                    <TableCell>{ d.nombre }</TableCell>
                                    <TableCell>{ categoriaDeportista(new Date(d.deportista.fechaNacimiento)) } años</TableCell>
                                    <TableCell>{ d.deportista.rama }</TableCell>
                                    <TableCell>{ d.deportista.patin }</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                        <Pagination count={Math.ceil(total / 50)} disabled={Math.ceil(total / 50) === 1}
                            variant="outlined" page={page + 1} color="primary" 
                            onChange={ (_, newValor) => chagePage(newValor) } 
                        />
                    </Stack>

                </TableContainer>
            </Paper>
        </Grid>
        )}}
        </form.Field>
    )
}
