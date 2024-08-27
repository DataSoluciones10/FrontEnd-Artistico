
import { Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { getEnvVariables } from "../../../../helpers"
import { AlertaInformativa } from "../../../components"
import { useAsistenciasStore } from "../../../../store";
import { useNavigate } from 'react-router-dom';



const { VITE_APP_PAGINADO: paginado } = getEnvVariables();




export const TablaAsistenciasMes = ({ chagePage, page, data }:any) => {


    const navigate = useNavigate()
    const { totalAsistenciasMes } = useAsistenciasStore();


    const handleGenerarAsistencia = async(id:string) => {
        navigate(`/admin/asistencia/${id}/detail`)
    }


    return (

        <>
        {(data.length > 0) 
        ?   <Paper sx={{mt:2, width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>

                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Mes</TableCell>
                                <TableCell>Nombre</TableCell>
                                <TableCell>Dias Pagos</TableCell>
                                <TableCell>Dias Asistidos</TableCell>
                                <TableCell>Diferencia</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                        {data.map((as: any) => (
                            <TableRow key={as.id} onClick={ () => handleGenerarAsistencia(as.id) }>
                                <TableCell>{as.mes}</TableCell>
                                <TableCell>{as.usuario.nombre}</TableCell>
                                <TableCell>{ as.dias_pagos }</TableCell>
                                <TableCell>{ as.dias_asistidos }</TableCell>
                                <TableCell>
                                    <Typography sx={{color:(as.dias_pagos - as.dias_asistidos < 0) ? 'red' : 'green', fontWeight:'bold'}}>
                                        { as.dias_pagos - as.dias_asistidos }
                                    </Typography>
                                </TableCell>
                            </TableRow >
                        ))}
                        </TableBody>
                    </Table>

                    <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                        <Pagination count={Math.ceil(totalAsistenciasMes / +paginado)} disabled={Math.ceil(totalAsistenciasMes / +paginado) === 1}
                            variant="outlined" page={page + 1} color="primary" 
                            onChange={ (_, newValor) => chagePage(newValor) } 
                        />
                    </Stack>

                </TableContainer>
            </Paper>

        :   <AlertaInformativa titulo="No tienes asistecias en este filtro..."/>
        }
        </>


    )
}
