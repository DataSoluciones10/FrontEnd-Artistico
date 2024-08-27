
import { useState } from 'react';

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { useComponeteTemporadas, useImagenes } from '../../../../hooks';
import { separadorMillares } from '../../../../helpers';
import { ModalVerImagen, TooltipAndIcon } from '../../../components';

import dayjs from 'dayjs';
import Swal from 'sweetalert2';








export const TablaAbonosXEntidad = () => {


    const { toggleModalImg } = useImagenes();
    const { abonosEntidades, eliminarAbonoEntidad } = useComponeteTemporadas();

    const [imagen, setImagen] = useState<string | null>(null);



    const handleEliminar = async (id:string) => {
        const resp = await Swal.fire({
            title: 'Eliminar Abono',
            text: '¿Esta Seguro De Eliminar Este Abono.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            await eliminarAbonoEntidad(id);
        }
    }



    const handleVerImagen = async (img:string) => {
        setImagen(img);
        toggleModalImg(true);
    }




    return (
        <>
        <Typography variant='h4' sx={{mb:1, textAlign:'center'}}>Abonos Realizados</Typography>

        <Paper sx={{width:'100%',maxWidth:{xs:500, sm:'100%', md:'100%'}, overflowX:'auto'}}>
            <TableContainer>
                <Table sx={{minWidth: 450}}>
                    <TableHead>
                        <TableRow>
                            <TableCell>Fecha</TableCell>
                            <TableCell>Valor</TableCell>
                            <TableCell>Medio</TableCell>
                            <TableCell>Observación</TableCell>
                            <TableCell>Acción</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                    {abonosEntidades.map((abono:any) => (
                        <TableRow key={abono.id}>
                            <TableCell >{ dayjs(abono.createdAt).format('DD[/]MMM[/]YYYY') }</TableCell >
                            <TableCell>{`$${separadorMillares(abono.valor)}`}</TableCell>
                            <TableCell>{abono.medio}</TableCell>
                            <TableCell>{abono.observacion}</TableCell>
                            <TableCell>
                                <TooltipAndIcon
                                    titulo="Ver Comprobante"
                                    icono="verimg"
                                    onClick={ () => handleVerImagen(abono.img) }
                                />

                                <TooltipAndIcon
                                    titulo="Eliminar Abono"
                                    icono="eliminar"
                                    color='red'
                                    onClick={ () => handleEliminar(abono.id) }
                                />
                            </TableCell>
                        </TableRow >
                    ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>

        <ModalVerImagen img={imagen} carpeta="abono_entidad" />
        </>
    )
}
