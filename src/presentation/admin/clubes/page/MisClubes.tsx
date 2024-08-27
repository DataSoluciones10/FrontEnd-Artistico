
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import { DisenioPaginas } from "../../../layouts"
import { AlertaInformativa, TooltipAndIcon, CargandoMedio } from "../../../components";
import { useClubes } from "../../../../hooks";
import { Club } from "../../../../interfaces";



export const MisClubes = () => {

    
    const navigate = useNavigate();
    const { clubes, isLoadingClub, startClubPorDirector } = useClubes();


    useEffect(() => {
        startClubPorDirector();
        // return () => clearActiveClub();
    }, [])


    const handleEditarInfo = (id: string) => {
        navigate(`/admin/miclub/${id}/update`);
    }



    if(isLoadingClub) {
        return (
            <DisenioPaginas titulo="Listado De Mis Entidades" url="deportista/create" add={true}>
                <CargandoMedio titulo="Cargando Entidades..." />
            </DisenioPaginas>
        )
    }




    return (

        <DisenioPaginas titulo="Listado De Mis Entidades" url="club/create" add={true}>
            {
            (clubes.length > 0) 
            ?   <>

                {/* <BuscarClienteScreen /> */}

                <Paper>
                    <TableContainer>
                        <Table sx={{ minWidth: 400 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Entidad</TableCell>
                                    <TableCell>Region</TableCell>
                                    <TableCell>Ciudad</TableCell>
                                    <TableCell>Estado</TableCell>
                                    <TableCell>Acción</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                            {clubes.map((c: Club) => (
                                <TableRow key={c.id}>
                                    <TableCell >{ c.nombre }</TableCell>
                                    <TableCell >{ c.entidad }</TableCell>
                                    <TableCell >{ c.departamento.name }</TableCell>
                                    <TableCell >{ c.ciudad.name }</TableCell>
                                    <TableCell >
                                        { (c.estado)
                                        ? <Chip label="Activo" color="success"/>
                                        : <Chip label="Inactivo" color="error"/>
                                        }
                                    </TableCell >
                                    <TableCell >

                                        <TooltipAndIcon
                                            titulo='Editar Club'
                                            icono='editar'
                                            onClick={ () => handleEditarInfo(c.id!) }
                                        />

                                    </TableCell >
                                </TableRow >
                            ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
                </>

                : <AlertaInformativa titulo="No hay organizaciones creadas por el momentos..."/>

            }
        </DisenioPaginas>

    )


}
