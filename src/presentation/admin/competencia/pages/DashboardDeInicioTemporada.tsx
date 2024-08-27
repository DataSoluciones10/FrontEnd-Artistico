
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Box } from "@mui/material";
import { iconos } from "../../../../data";
import { CargandoMedio } from "../../../components";
import { DisenioDespliegue } from "../../../layouts";
import { CantidadDeportistasXBaterias, FormularioInicioCompetencia, GeneracionBaterias, GeneracionBateriasClasificatoria, GruposDeClasificatoria } from "../views";
import { useComponeteTemporadas } from "../../../../hooks";
import { GenerarBateriasService } from "../../../../services";
import { AcordionScreen } from '../../../components/components/AcordionScreen';





export const DashboardDeInicioTemporada = () => {



    const { id } = useParams();
    const navigate = useNavigate();
    const { categoriaTem, isLoadingCategoriaTemporada, categoriTemporadaXId, activeClearCategoria } = useComponeteTemporadas();


    useEffect(() => {
        if( id ){ categoriTemporadaXId(id) }
        return () => activeClearCategoria();
    }, [id])
    


    const handleVerReportes = () => {
        navigate(`/admin/registro/prueba/${id}`);
    }


    const handleClasificatoria = () => {
        navigate(`/admin/reporte/clasificatoria/${id}`);
    }


    const handleVerCarreraTiempoReal = () => {
        const url = `/competencia/tiempo/${id}/real`;
        window.open(url, '_blank');
    }


    const handleGoRoute = () => {
        navigate(-1);
    }



    const handleGenerarInfo = async(cantidad:string) => {
        const resp = await GenerarBateriasService.generarBaterias({id, cantidad});
        return resp;
    }

    

    const menu = [ 
        { title: 'Reportes Pruebas', action: handleVerReportes, icon: iconos['consultar'] },
        { title: 'Reportes Clasificatoria', action: handleClasificatoria, icon: iconos['tree'] },
        { title: 'Pantalla Completa', action: handleVerCarreraTiempoReal, icon: iconos['pantalla'] },
        { title: 'Pagina Anterior', action: handleGoRoute, icon: iconos['back'] },
    ]



    if(isLoadingCategoriaTemporada) {
        return (
            <DisenioDespliegue  titulo={`Cargando Información`} menu={menu}>
                <CargandoMedio titulo="Preparando inicio de competencia..." />
            </DisenioDespliegue>
        )
    }





    return (
        <DisenioDespliegue  titulo={`Inicio competencia ${categoriaTem?.label}`} menu={menu}>
            <Box sx={{mt:5}} />

            <AcordionScreen titulo="Configuración Para Competir" margin={1.5} expandir={true}>
                <FormularioInicioCompetencia />
            </AcordionScreen>

            {(categoriaTem?.clasificatoria)
            ?   <AcordionScreen titulo="Series Clasificatorias" margin={1.5}>
                    <GeneracionBateriasClasificatoria />
                    <GruposDeClasificatoria id={id} />
                </AcordionScreen>
            :   <AcordionScreen titulo="Baterias Competencia" margin={1.5}>
                    <GeneracionBaterias funcion={ handleGenerarInfo } />
                </AcordionScreen>
            }
            
            <AcordionScreen titulo="Deportistas por Categoria" margin={1.5}>
                <CantidadDeportistasXBaterias />
            </AcordionScreen>

            <Box sx={{height:70}} />
        </DisenioDespliegue>

    )
}
