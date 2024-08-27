
import React  from "react";
import { useNavigate } from "react-router-dom";

import { TableCell } from "@mui/material"
import { TooltipAndIcon } from "../../../components"
import { useImagenes, useUsuarios } from "../../../../hooks";




export const AccionesDeportistas = React.memo(({ user }:any) => {


    const navigate = useNavigate();
    const { infoActiveUsuario } = useUsuarios();
    const { modalFormDosToggle } = useImagenes();



    const handleEditarInfo = (e:any, ruta:string) => {
        e.stopPropagation();
        navigate(`/admin/deportista/${user.id}/${ruta}`);
    }



    const handleCertificado = (e:any) => {
        e.stopPropagation();
        infoActiveUsuario(user);
        modalFormDosToggle(true);
    }


    return (
        <>
                <TableCell>  
                    <TooltipAndIcon
                        titulo='Editar Deportista'
                        icono='editar'
                        onClick={ (e:any) => handleEditarInfo(e, 'update') }
                    />
                    <TooltipAndIcon
                        titulo='Pagos Deportista'
                        icono='pago'
                        onClick={ (e:any) => handleEditarInfo(e, 'mensualidad') }
                    />
                    <TooltipAndIcon
                        titulo='Certificado Deportivo'
                        icono='pdf'
                        onClick={ (e:any) => handleCertificado(e) }
                    />
                </TableCell >
        </>
    )
})
