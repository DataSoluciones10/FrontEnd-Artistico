
import { useState } from "react";

import { Chip, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { descargarPDF, getEnvVariables, separadorMillares } from "../../../../helpers"
import { AlertaInformativa, BackdropScreen, TooltipAndIcon } from "../../../components"
import { useImagenes, useUsuarios } from "../../../../hooks";
import { useFacturaDeportistaStore } from "../../../../store";
import { DescargasService } from "../../../../services";


const { VITE_APP_PAGINADO: paginado } = getEnvVariables();




export const TablaInfoPagosFactura = ({ chagePage, page, data }:any) => {


    const { infoActiveUsuario } = useUsuarios();
    const { totalFacturas } = useFacturaDeportistaStore();
    const { toggleModalForm, modalFormDosToggle } = useImagenes();
    const { startFacturaDeportistaID } = useFacturaDeportistaStore();

    const [cargando, setCargando] = useState(false);



    const handleAgreegarPago = (deportista:any) => {
        infoActiveUsuario(deportista);
        toggleModalForm(true);
    }



    const handleVerAbonos = (id:string) => {
        startFacturaDeportistaID(id)
        modalFormDosToggle(true);
    }



    const handleDescargarInfo = async(fac:any) => {
        const nombreArchivo = `Pago-${fac.deportista.nombre.replaceAll(' ', '')}`
        setCargando(true);
        const data = await DescargasService.descargarComprobantePagoFactura(fac.id);
        setCargando(false);
        descargarPDF(data, nombreArchivo);
    }



    return (

        <>
        {(data.length > 0) 
        ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                <BackdropScreen cargando={cargando} titulo="Espere por favor, estamos procesando tu solicitud." />


                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>

                        <TableHead>
                            <TableRow>
                                <TableCell>Fecha</TableCell>
                                <TableCell>Ref</TableCell>
                                <TableCell>Deportista</TableCell>
                                <TableCell>Valor</TableCell>
                                <TableCell>Abono</TableCell>
                                <TableCell>Saldo</TableCell>
                                <TableCell>Estado</TableCell>
                                <TableCell>Acción</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                        {data.map((fac: any) => (
                            <TableRow key={fac.id} >
                                <TableCell>{fac.mes_pago}</TableCell>
                                <TableCell>{`000`}</TableCell>
                                <TableCell>{ fac.deportista?.nombre }</TableCell>
                                <TableCell>{ `$${separadorMillares(fac.valor)}` }</TableCell>
                                <TableCell>{ `$${separadorMillares(fac.valor - fac.saldo)}` }</TableCell>
                                <TableCell>{ `$${separadorMillares(fac.saldo)}` }</TableCell>
                                <TableCell>
                                    <Stack sx={{justifyContent:'center'}} direction="row" spacing={1}>
                                        {(fac.estado_cobrar === 'SALDO') ? <Chip label={fac.estado_cobrar} sx={{background:'#EED02A', color:'white'}} />
                                        : (fac.estado_cobrar === 'PAGO') ? <Chip label={fac.estado_cobrar} color="success" />
                                        : <Chip label={fac.estado_cobrar} sx={{background:'red', color:'white'}} />
                                        }
                                    </Stack>
                                </TableCell>

                                <TableCell>  
                                    {(fac.estado_cobrar === 'SALDO' || fac.estado_cobrar === 'DEUDA') &&
                                    <TooltipAndIcon
                                        titulo='Agregar Abono'
                                        icono='add_circle'
                                        onClick={ () => handleAgreegarPago(fac) }
                                    />
                                    }

                                    {(fac.estado_cobrar === 'PAGO') &&
                                    <TooltipAndIcon
                                        titulo='Descargar Factura'
                                        icono='descargar'
                                        onClick={ () => handleDescargarInfo(fac) }
                                    />
                                    }
                                    
                                    {(fac.estado_cobrar !== 'DEUDA') &&
                                    <TooltipAndIcon
                                        titulo='Ver Abonos'
                                        icono='ver'
                                        onClick={ () => handleVerAbonos(fac.id) }
                                    />
                                    }
                                </TableCell >
                            </TableRow >
                        ))}
                        </TableBody>
                    </Table>

                    <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                        <Pagination count={Math.ceil(totalFacturas / +paginado)} disabled={Math.ceil(totalFacturas / +paginado) === 1}
                            variant="outlined" page={page + 1} color="primary" 
                            onChange={ (_, newValor) => chagePage(newValor) } 
                        />
                    </Stack>

                </TableContainer>
            </Paper>

        :   <AlertaInformativa titulo="No hay facturas ingresadas en el momento..."/>
        }
        </>


    )
}
