
import { Box, Grid } from "@mui/material";
import { CargandoMedio, NoDatosBoton } from "../../../components"
import { useListadoFactura } from "../../../../hooks";
import { BuscarDeportistaFacturas, TablaInfoPagosFactura } from "../components";
import { useConfiguracionClubStore } from "../../../../store";
import { useEffect } from "react";







export const PagosSinAbonoFactura = () => {



    const { pagosDeportistaQuery, termino, chageTermino, chagePage, page } = useListadoFactura({estado:'DEUDA'});
    const { startListadoMisConfiguraciones, configuracionesClub } = useConfiguracionClubStore(); 



    useEffect(() => {
        startListadoMisConfiguraciones();
    }, [])




    if(configuracionesClub.length < 1) {
    // if(pagosDeportistaQuery.isError) {
        return ( 
            <Grid container>
                <NoDatosBoton
                    titulo='No tienes una configuración de club creada, por favor click en el boton para crear.'
                    boton='Crear Configuración'
                    url='/admin/setting/director'
                />
            </Grid>
        )
    }




    return (

        <>
            {(pagosDeportistaQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando Información..." />
            :   <>
                    <BuscarDeportistaFacturas termino={ termino } chageTermino={chageTermino} />
                    <TablaInfoPagosFactura chagePage={chagePage} page={page} data={pagosDeportistaQuery?.data} />
                </>
            }
            <Box sx={{height:50}} />
        </>

    )
}
