
import { Checkbox, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { getEnvVariables } from "../../../../helpers"
import { AlertaInformativa } from "../../../components"
import { useAsistenciasStore } from "../../../../store";
import { useCallback } from "react";


const { VITE_APP_PAGINADO: paginado } = getEnvVariables();




export const TablaNoAsistenciasDiarias = ({ chagePage, page, data, profesor, selected, setSelected, }:any) => {


    const { totalAsistencias } = useAsistenciasStore();


    const handleSelectAllClick = useCallback((event:any) => {
        if (event.target.checked) {
            const newSelected = data.map((p:any) => p.id);
            setSelected(newSelected);
        } else {
            setSelected([]);
        }
    }, []);


    const handleClick = useCallback((id:string) => {
        setSelected((items:any) => {
            const newSelected = items.includes(id) 
            ? items.filter((item:string) => item !== id) 
            : [...items, id];
            return newSelected;
        });
    }, []);

    

    const isSelected = useCallback( (id:string) => selected.includes(id), [selected]);



    return (

        <>
        {(data.length > 0) 
        ?   <Paper sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>
                <TableContainer>
                    <Table sx={{minWidth:700, overflowX:'auto'}}>
                        <TableHead>
                            <TableRow>
                                <TableCell padding="checkbox" style={{padding:4}}>
                                    <Checkbox color="secondary"
                                        indeterminate={ selected.length > 0 && selected.length < data.length }
                                        checked={ data.length > 0 && selected.length === data.length }
                                        onChange={ handleSelectAllClick }
                                    />
                                </TableCell>
                                <TableCell sx={{width:'40%'}}>Nombre</TableCell>
                                {(!profesor) 
                                ?   <>
                                    <TableCell sx={{width:'30%'}}>Rama</TableCell>
                                    <TableCell sx={{width:'30%'}}>Patin</TableCell>
                                    </>
                                :   <>
                                    <TableCell sx={{width:'30%'}}>Telefono</TableCell>
                                    <TableCell sx={{width:'30%'}}>Correo</TableCell>
                                    </>
                                }
                            </TableRow>
                        </TableHead>

                        <TableBody>
                        {data.map((as: any) => (
                            <TableRow key={as.id} onClick={(_) => handleClick(as.id)}>
                                <TableCell padding="checkbox">  
                                    <Checkbox color="primary" checked={isSelected(as.id)} />
                                </TableCell>
                                <TableCell>{as.nombre}</TableCell>
                                {(!profesor) 
                                ?   <>
                                    <TableCell>{ as.deportista.rama }</TableCell>
                                    <TableCell>{ as.deportista.patin }</TableCell>
                                    </>
                                :   <>
                                    <TableCell>{ as.movil }</TableCell>
                                    <TableCell>{ as.correo }</TableCell>
                                    </>
                                }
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
