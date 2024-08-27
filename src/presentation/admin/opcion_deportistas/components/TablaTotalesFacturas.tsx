
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { separadorMillares } from "../../../../helpers";
import { useFacturaDeportistaStore } from "../../../../store";










export const TablaTotalesFacturas = () => {


    const { tablaTotales } = useFacturaDeportistaStore();



    return (

        <>
        {(tablaTotales) &&
            <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto', mb:3}}>
                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>

                        <TableHead>
                            <TableRow>
                                <TableCell># Facturas</TableCell>
                                <TableCell>Total Deuda</TableCell>
                                <TableCell>Abonos</TableCell>
                                <TableCell>Saldo</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            <TableRow >
                                <TableCell>{tablaTotales.numeroFacturas}</TableCell>
                                <TableCell>{ `$${separadorMillares(tablaTotales.total)}` }</TableCell>
                                <TableCell>{ `$${separadorMillares(tablaTotales.abonos)}` }</TableCell>
                                <TableCell>{ `$${separadorMillares(tablaTotales.total - tablaTotales.abonos)}` }</TableCell>
                            </TableRow >
                        </TableBody>

                    </Table>
                </TableContainer>
            </Paper>
        }
        </>
    )
}
