
import { useNavigate } from 'react-router-dom';

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { separadorMillares } from '../../../../helpers';
import { useComponeteTemporadas } from '../../../../hooks';






export const TablaReporteAbonosTemporada = () => {


    const navigate = useNavigate();
    const { deudaEntidades, abonosTotales, categoriaTem } = useComponeteTemporadas();


    const handleVerAbonos = (id:string) => {
        navigate(`/admin/abonos/${id}/${categoriaTem.id}`)
    }



    return (

        <>
            {(abonosTotales) &&
            <Paper sx={{width:'100%',maxWidth:{xs:500, sm:'100%', md:'100%'}, overflowX:'auto', mb:4}}>
                <TableContainer>
                    <Table sx={{ minWidth: 400 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{width:'34%'}}>Total</TableCell>
                                <TableCell sx={{width:'33%'}}>Abonos</TableCell>
                                <TableCell sx={{width:'33%'}}>Saldo</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell >{`$${separadorMillares(abonosTotales.total)}`}</TableCell>
                                <TableCell >{`$${separadorMillares(abonosTotales.abonos)}`}</TableCell>
                                <TableCell >{`$${separadorMillares(abonosTotales.total - abonosTotales.abonos)}`}</TableCell>
                            </TableRow >
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
            }
            


            <Paper sx={{width:'100%',maxWidth:{xs:500, sm:'100%', md:'100%'}, overflowX:'auto', mb:4}}>
                <TableContainer>
                    <Table sx={{ minWidth: 400 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Club</TableCell>
                                <TableCell>Inscripciones</TableCell>
                                <TableCell>Total</TableCell>
                                <TableCell>Abonos</TableCell>
                                <TableCell>Saldo</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {deudaEntidades.map(item => {

                                const isPending = (item.deuda - item.abonos > 0);

                            return (
                                <TableRow key={item.inscripcion_club} sx={{cursor:'pointer'}} 
                                    onClick={() => handleVerAbonos(item.inscripcion_club) }
                                    className={(isPending) ? 'color-error' : '' }
                                >
                                    <TableCell className={(isPending) ? 'titulo-blanco' : '' }>{ item.nombre }</TableCell>
                                    <TableCell className={(isPending) ? 'titulo-blanco' : '' }>{ item.numInscripciones }</TableCell>
                                    <TableCell className={(isPending) ? 'titulo-blanco' : '' }>{`$${separadorMillares(item.deuda)}`}</TableCell>
                                    <TableCell className={(isPending) ? 'titulo-blanco' : '' }>{`$${separadorMillares(item.abonos)}`}</TableCell>
                                    <TableCell className={(isPending) ? 'titulo-blanco' : '' }>{`$${separadorMillares(item.deuda - item.abonos)}`}</TableCell>
                                </TableRow>
                            )
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </>
    )
}
