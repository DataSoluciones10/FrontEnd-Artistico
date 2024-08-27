
import { useEffect } from "react";

import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { useAbonosFacturaStore, useFacturaDeportistaStore } from "../../../../store";
import { separadorMillares } from "../../../../helpers";
import { AlertaInformativa, TooltipAndIcon } from "../../../components";
import dayjs from 'dayjs';









export const TablaAbonosRealizados = () => {


    const { activeFacturaDeportista } = useFacturaDeportistaStore();
    const { abonos, listadoAbonoFacturaClear, startListadoAbonosXFactura } = useAbonosFacturaStore();


    useEffect(() => {
        if(activeFacturaDeportista) {
            startListadoAbonosXFactura(activeFacturaDeportista.id)
        }
        return () => { listadoAbonoFacturaClear() };
    }, [activeFacturaDeportista])



    const handleEliminarAbono = (id:string) => {
        console.log(id)
    }
    




    return (

        <>
        {(abonos.length > 0) 
        ?   <Box sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto' }}>
                <TableContainer>
                    <Table sx={{minWidth:700, mb:4}}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Fecha</TableCell>
                                <TableCell>Medio</TableCell>
                                <TableCell>Valor</TableCell>
                                <TableCell>Acción</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                        {abonos.map((abn: any) => (
                            <TableRow key={abn.id} >
                                <TableCell>{ dayjs(abn.fecha_pago).format('DD[/]MMM[/]YYYY')}</TableCell>
                                <TableCell>{ abn.medio_pago }</TableCell>
                                <TableCell>{ `$${separadorMillares(abn.valor)}` }</TableCell>
                                <TableCell>  
                                    <TooltipAndIcon
                                        titulo='Eliminar Abono'
                                        icono='eliminar'
                                        color='red'
                                        onClick={ () => handleEliminarAbono(abn.id) }
                                    />
                                </TableCell >
                            </TableRow >
                        ))}
                            <TableRow>
                                <TableCell />
                                <TableCell><Typography variant="h3">Total Abonos</Typography></TableCell>
                                <TableCell colSpan={2}><Typography variant="h3">
                                    { `$${separadorMillares(abonos.reduce((acc:any, item:any) => acc + item.valor, 0))}` }
                                </Typography></TableCell>
                            </TableRow >
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

        :   <AlertaInformativa titulo="No hay abonos ingresados en el momento..."/>
        }
    </>
    )
}
