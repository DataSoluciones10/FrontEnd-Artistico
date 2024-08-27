
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import {Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { AlertaInformativa } from "../../../components";
import { useInscripcionStore } from "../../../../store";






export const CantidadDeportistasXBaterias = () => {


    const { id } = useParams();
    const { contadorXCategorias, startContadorXCategoria } = useInscripcionStore();


    useEffect(() => {
        if( id ){ startContadorXCategoria(id) }
    }, [id])
    


    return (
        <>
        {(contadorXCategorias.length > 0) 
        ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{width:'35%'}}>Categoria</TableCell>
                                <TableCell sx={{width:'35%'}}>Rama</TableCell>
                                <TableCell sx={{width:'30%'}}>Total Deportistas</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                        {contadorXCategorias.map((categoria: any) => (
                            <TableRow key={categoria.key}>
                                <TableCell>{ categoria.categoria }</TableCell>
                                <TableCell>{ categoria.rama }</TableCell>
                                <TableCell>{ categoria.contador }</TableCell>
                            </TableRow >
                        ))}

                            <TableRow>
                                <TableCell colSpan={2}>Total</TableCell>
                                <TableCell>{contadorXCategorias?.reduce( (total, item) => total + item.contador, 0 )}</TableCell>
                            </TableRow >
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
            
        :   <AlertaInformativa titulo="No hay listado de categorias por el momento..."/>
        }
    </>
    )
}
