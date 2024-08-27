
import { useEffect } from "react";

import { Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { DisenioConFuncion } from "../../../layouts"
import { AlertaInformativa, ModalFormulario, TooltipAndIcon } from "../../../components";
import { useImagenes } from "../../../../hooks";
import { FormCrearFaltas } from "../components";
import { useFaltasStore } from "../../../../store";





export const ListadoFaltas = () => {



    const { faltas, activeFalta, startListadoFaltas, clearActiveFalta, clearListadoFaltas, startFaltaPorID } = useFaltasStore();
    const { toggleModalForm } = useImagenes();



    useEffect(() => {
        startListadoFaltas();
        return () => clearListadoFaltas()
    }, [])


    
    const handleEditarInfo = (id:string) => {
        startFaltaPorID(id);
        toggleModalForm(true);
    }



    const handleCrearFalta = () => {
        toggleModalForm(true);
    }



    const cerrarModal = () => {
        clearActiveFalta();
        toggleModalForm(false);
    }



    return (

        <DisenioConFuncion titulo="Listado de Faltas" handleFuncion={ handleCrearFalta }>

            {(faltas.length > 0) 
            ?   <>
                <Paper sx={{mt:5}}>
                    <TableContainer>
                        <Table sx={{ minWidth: 400 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nombre</TableCell >
                                    <TableCell>Descalifica</TableCell >
                                    <TableCell>Descontar</TableCell >
                                    <TableCell>Acción</TableCell >
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {faltas.map((c: any) => (
                                <TableRow key={c.id}>
                                    <TableCell >{ c.nombre }</TableCell>
                                    <TableCell >
                                        { (c.descalificacion)
                                        ? <Chip label="Si" color="success"/>
                                        : <Chip label="No" color="error"/>
                                        }
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="overline" sx={{fontSize:17, fontWeight:'bold'}}>{c.descontar}</Typography>seg.
                                    </TableCell>
                                    <TableCell>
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
                            <Pagination count={Math.ceil(faltas.length / 50)} 
                                variant="outlined" page={0 + 1} color="primary" 
                                disabled={Math.ceil(faltas.length / 50) === 1}
                            />
                        </Stack>
                    </TableContainer>
                </Paper>
                </>

                : <AlertaInformativa titulo="No hay faltas creadas por el momento..."/>
            }


            <ModalFormulario titulo={`${(!activeFalta) ? 'Crear' : 'Actualizar'} Falta`} onClose={cerrarModal} valor={activeFalta || {}}>
                <FormCrearFaltas />
            </ModalFormulario>

        </DisenioConFuncion>
    )
}
