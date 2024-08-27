
import { useEffect, useState } from 'react';

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { separadorMillares } from '../../../../helpers';
import { useComponeteTemporadas } from '../../../../hooks';







export const TablaTotalesAbonos = () => {


    const { abonosEntidades, totalAbonoEntidad } = useComponeteTemporadas();
    const [totales, setTotales] = useState(0);


    useEffect(() => {
        if(abonosEntidades){
            const valor = abonosEntidades.reduce((acu, valor) => acu + valor.valor, 0);
            setTotales(valor);
        }
    }, [abonosEntidades])
    



    return (

        <>
        <TableContainer sx={{width:'34%', margin:'0 auto'}}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Costo Entidad</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    <TableRow>
                        <TableCell >{`$${separadorMillares(totalAbonoEntidad.valor_entidad)}`}</TableCell>
                    </TableRow >
                </TableBody>
            </Table>
        </TableContainer>


        <Paper sx={{width:'100%',maxWidth:{xs:500, sm:'100%', md:'100%'}, overflowX:'auto', mb:4}}>
            <TableContainer>
                <Table sx={{ minWidth: 400 }}>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{width:'34%'}}>Costo Deportista</TableCell>
                            <TableCell sx={{width:'33%'}}># Deportistas</TableCell>
                            <TableCell sx={{width:'33%'}}>Total Deportistas</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <TableRow>
                            <TableCell >{ `$${separadorMillares(totalAbonoEntidad.valor_deportista)}` }</TableCell>
                            <TableCell >{ totalAbonoEntidad.numero_deportistas }</TableCell>
                            <TableCell >{ `$${separadorMillares(totalAbonoEntidad.valor_deportista * totalAbonoEntidad.numero_deportistas)}` }</TableCell>
                        </TableRow >
                    </TableBody>
                </Table>
            </TableContainer>

            <TableContainer>
                <Table sx={{ minWidth: 400 }}>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{width:'34%'}}>Total</TableCell>
                            <TableCell sx={{width:'33%'}}>Abonos</TableCell>
                            <TableCell sx={{width:'33%'}}>Saldo Total</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <TableRow>
                            <TableCell >
                                { `$${separadorMillares((totalAbonoEntidad.valor_deportista * totalAbonoEntidad.numero_deportistas) + totalAbonoEntidad.valor_entidad)}` }
                            </TableCell>
                            <TableCell >{ `$${separadorMillares(totales)}` }</TableCell >
                            <TableCell >
                            { `$${separadorMillares((totalAbonoEntidad.valor_deportista * totalAbonoEntidad.numero_deportistas) + totalAbonoEntidad.valor_entidad - totales)}` }
                            </TableCell >
                        </TableRow >
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
        </>

    )
}
