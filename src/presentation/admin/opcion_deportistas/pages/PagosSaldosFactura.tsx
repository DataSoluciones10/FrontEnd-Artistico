

import { Box, Grid } from "@mui/material"
import { BuscarDeportistaFacturas, TablaInfoPagosFactura } from "../components"
import { CargandoMedio } from "../../../components"
import { useListadoFactura } from "../../../../hooks";







export const PagosSaldosFactura = () => {


    const { pagosDeportistaQuery, termino, chageTermino, chagePage, page } = useListadoFactura({estado:'SALDO'});



    return (

        <Grid container sx={{width:'100%', }}>
            
            {(pagosDeportistaQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando facturas de mes..." />
            :   <>
                    <BuscarDeportistaFacturas termino={ termino } chageTermino={chageTermino} />
                    <TablaInfoPagosFactura chagePage={chagePage} page={page} data={pagosDeportistaQuery?.data} />
                </>
            }

            <Box sx={{height:50}} />
        </Grid>

    )



}
