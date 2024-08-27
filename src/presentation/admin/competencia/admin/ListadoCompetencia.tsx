
import { useEffect } from "react";

import { DisenioPaginas } from "../../../layouts"
import { AlertaInformativa, CargandoMedio, ModalFormulario } from "../../../components";
import { useCompetencias, useImagenes, useValidarRoles } from "../../../../hooks";
import { ActualizarPDFCompetencia, TablaCompetencias } from "../components";





export const ListadoCompetencia = () => {


    const { isAdminRol } = useValidarRoles();
    const { funcionImagen, toggleModalForm } = useImagenes();
    const { competencias, competencia, listadoCompetencias, isLoadingCompetencia } = useCompetencias();



    useEffect(() => {
        listadoCompetencias();
    }, [])


    
    
    const cerrarModal = () => {
        toggleModalForm(false);
        funcionImagen(undefined);
    }



    if(isLoadingCompetencia) {
        return (
            <DisenioPaginas titulo="Listado Competencia" url="competencia/create" add={true} disabled={!isAdminRol()}>
                <CargandoMedio titulo="Cargando Competencias..." />
            </DisenioPaginas>
        )
    }
    


    return (

        <DisenioPaginas titulo="Listado Competencia" url="competencia/create" add={true} disabled={!isAdminRol()}>
            {(!competencias || competencias.length > 0) 
            ?  <TablaCompetencias /> 
            :   <AlertaInformativa titulo="No hay competencias creadas por el momento..."/>
            }


            <ModalFormulario titulo="Editar Imagen PDF" onClose={cerrarModal} valor={competencia}>
                <ActualizarPDFCompetencia />
            </ModalFormulario>
        </DisenioPaginas>

    )

    
}
