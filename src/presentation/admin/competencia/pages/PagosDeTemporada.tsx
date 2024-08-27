
import { useParams } from "react-router-dom";
import { DisenioPaginas } from "../../../layouts";
import { useEffect } from "react";
import { useComponeteTemporadas } from "../../../../hooks";
import { AlertaInformativa, CargandoMedio } from "../../../components";
import { TablaReporteAbonosTemporada } from "../components";






export const PagosDeTemporada = () => {


    const { id } = useParams();
    const { deudaEntidades,
            listadoPagosTotales, 
            limpiarListaAbonos, 
            isLoadingAbonosEntidad, 
            categoriaTem, 
            activeClearCategoria, 
            categoriTemporadaXId } = useComponeteTemporadas();



    useEffect(() => {
        if(id){ 
            listadoPagosTotales(id);
            categoriTemporadaXId(id);
        }
        return () => { 
            limpiarListaAbonos();
            activeClearCategoria();
        }
    }, [id])
    




    if(isLoadingAbonosEntidad) {
        return (
            <DisenioPaginas titulo={`Pagos ${(categoriaTem) ? `Patin ${categoriaTem.label}` : "Tipo Patin..."}`} url={1} add={false} subtitulo="Información de Temporada">
                <CargandoMedio titulo="Cargando información de pagos..." />
            </DisenioPaginas>
        )
    }



    return (

        <DisenioPaginas titulo={`Pagos ${(categoriaTem) ? `Patin ${categoriaTem.label}` : "Tipo Patin..."}`} url={1} add={false} subtitulo="Información de Temporada">
            {(deudaEntidades.length > 0)
            ?   <TablaReporteAbonosTemporada />
            :   <AlertaInformativa titulo="No Hay Pagos Por Los Momentos..."/>
            }
        </DisenioPaginas>

    )
}
