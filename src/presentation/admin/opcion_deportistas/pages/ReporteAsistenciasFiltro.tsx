
import { useEffect } from "react";

import { Box } from "@mui/material";
import { useAsistenciasFiltros } from "../../../../hooks";
import { CargandoMedio } from "../../../components";
import { DisenioSinBotones } from "../../../layouts"
import { FormBusquedaAsistencias, TablaAsistenciasMes } from "../components"
import { useFacturaDeportistaStore } from "../../../../store";






export const ReporteAsistenciasFiltro = () => {


    const { asistenciasXFiltrosTodos, chageFormValues, chagePage, page } = useAsistenciasFiltros();
    const { startListarTablaTotales } = useFacturaDeportistaStore();



    useEffect(() => {
        return () => { startListarTablaTotales(null) }
    }, [])



    return (

        <DisenioSinBotones titulo="Reporte de Asistencias">
            <FormBusquedaAsistencias chageFormValues={chageFormValues} />

            {(asistenciasXFiltrosTodos.isLoading)
            ?   <CargandoMedio titulo="Cargando Asitencias..." />
            :   <TablaAsistenciasMes chagePage={chagePage} page={page} data={asistenciasXFiltrosTodos?.data} />
            }
            <Box sx={{height:50}} />
        </DisenioSinBotones>

    )
}
