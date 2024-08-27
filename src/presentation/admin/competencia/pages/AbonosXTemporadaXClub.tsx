
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Box } from "@mui/material";
import { AlertaInformativaSinCentrar, CargandoMedio, ModalFormulario } from "../../../components";
import { iconos } from "../../../../data";
import { DisenioDespliegue } from "../../../layouts";
import { useComponeteTemporadas, useImagenes } from "../../../../hooks";
import { FormCrearAbonoEntidad, TablaAbonosXEntidad, TablaTotalesAbonos } from "../components";




export const AbonosXTemporadaXClub = () => {


    const { insclub, categoria } = useParams();
    const navigate = useNavigate();
    const { funcionImagen, toggleModalForm } = useImagenes();
    const { abonosEntidades, totalAbonoEntidad, isLoadingAbonosEntidad, limpiarListaAbonos, abonosXEntidades } = useComponeteTemporadas();



    useEffect(() => {
        if( insclub && categoria ) abonosXEntidades(insclub, categoria);
        return () => limpiarListaAbonos();
    }, [insclub, categoria]);



    const cerrarModal = () => {
        toggleModalForm(false);
        funcionImagen(undefined);
    }


    const handleCrearTemporada = () => {
        toggleModalForm(true);
    }


    const handleGoRoute = () => {
        navigate(-1);
    }


    const menu = [ 
        { title: 'Crear Abono', action: handleCrearTemporada, icon: iconos['plus'] },
        { title: 'Pagina Anterior', action: handleGoRoute, icon: iconos['back'] },
    ];




    if(isLoadingAbonosEntidad) {
        return (
            <DisenioDespliegue titulo="Crear Abono" subtitulo="Listado de abonos" menu={menu}>
                <CargandoMedio titulo="Cargando información de abonos..." />
            </DisenioDespliegue>
        )
    }



    return (

        <DisenioDespliegue titulo="Crear Abono" subtitulo="Listado de abonos" menu={menu}>

            { (totalAbonoEntidad) && <TablaTotalesAbonos /> }

            {(abonosEntidades.length > 0) 
            ?   <TablaAbonosXEntidad />
            :   <AlertaInformativaSinCentrar titulo="No hay abonos de la entidad por el momento..."/>
            }
            <Box sx={{height:50}} />

            <ModalFormulario titulo="Crear Abono" onClose={cerrarModal} valor={{}}>
                <FormCrearAbonoEntidad />
            </ModalFormulario>
        </DisenioDespliegue>
    )
        
}
