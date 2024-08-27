
import { Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { getEnvVariables } from "../../../../helpers"
import { AlertaInformativa } from "../../../components"
import { useAsistenciasStore } from "../../../../store";
import dayjs from "dayjs";
import 'dayjs/locale/es';
dayjs.locale('es');



const { VITE_APP_PAGINADO: paginado } = getEnvVariables();



export const TablaAsistenciasDiarias = ({ chagePage, page, data, profesor }:any) => {

    
    const { totalAsistencias } = useAsistenciasStore();


    
    return (
        <>
        {(data.length > 0) 
        ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>

                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{width:'30%'}}>Fecha</TableCell>
                                <TableCell sx={{width:'40%'}}>Usuario</TableCell>
                                {(!profesor) && <TableCell sx={{width:'30%'}}>Profesor</TableCell>}
                                {(profesor) && <TableCell sx={{width:'30%'}}>Rol</TableCell>}
                                {/* <TableCell>Acción</TableCell> */} 
                            </TableRow>
                        </TableHead>

                        <TableBody>
                        {data.map((as: any) => (
                            <TableRow key={as.id} >
                                <TableCell>{ dayjs(as.createdAt).format('dddd, DD/MMM/YYYY HH:mm') }</TableCell>
                                <TableCell>{ as.usuario?.nombre }</TableCell>
                                {(!profesor) && <TableCell>{ as.profesor?.nombre }</TableCell> }
                                {(profesor) && <TableCell>{ as.rol }</TableCell> }
                            </TableRow >
                        ))}
                        </TableBody>
                    </Table>

                    <Stack sx={{ py:2, display:'flex', justifyContent:'center', alignItems:'center' }}>
                        <Pagination count={Math.ceil(totalAsistencias / +paginado)} disabled={Math.ceil(totalAsistencias / +paginado) === 1}
                            variant="outlined" page={page + 1} color="primary" 
                            onChange={ (_, newValor) => chagePage(newValor) } 
                        />
                    </Stack>

                </TableContainer>
            </Paper>

        :   <AlertaInformativa titulo="El dia de hoy no tienes asistencias..."/>
        }
        </>


    )
}
