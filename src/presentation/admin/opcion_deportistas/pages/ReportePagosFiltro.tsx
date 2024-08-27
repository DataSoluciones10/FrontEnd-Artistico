
import { useEffect } from "react";

import { Box } from "@mui/material";
import { useFacturaFiltros } from "../../../../hooks";
import { CargandoMedio } from "../../../components";
import { DisenioSinBotones } from "../../../layouts"
import { FormBusquedaPagos, TablaInfoPagosFactura, TablaTotalesFacturas } from "../components"
import { useFacturaDeportistaStore } from "../../../../store";







export const ReportePagosFiltro = () => {


    const { facturasXFiltrosTodos, chageFormValues, chagePage, page } = useFacturaFiltros();
    const { startListarTablaTotales } = useFacturaDeportistaStore();




    useEffect(() => {
        return () => { startListarTablaTotales(null) }
    }, [])



    return (

        <DisenioSinBotones titulo="Reporte de Pagos">
            <FormBusquedaPagos chageFormValues={chageFormValues} />

            {(facturasXFiltrosTodos.isLoading)
            ?   <CargandoMedio titulo="Cargando facturas..." />
            :   <>
                    {/* <BuscarDeportistaFacturas termino={ termino } chageTermino={chageTermino} /> */}
                    <TablaTotalesFacturas />
                    <TablaInfoPagosFactura chagePage={chagePage} page={page} data={facturasXFiltrosTodos?.data} />
                </>
            }
            <Box sx={{height:50}} />
        </DisenioSinBotones>

    )
}
