
import { Box, Grid } from "@mui/material";
import { DisenioPaginas } from "../../../layouts";

import { CargandoMedio } from "../../../components";
import { useAdministradores } from "../../../../hooks";
import { BuscadorUsuarios, TablaUserAdmin } from "../components";






export const ListadoUsuarios = () => {


    const { adminQuery, chagePage, page, termino, chageTermino } = useAdministradores();



    return (

        <DisenioPaginas titulo="Listado de Usuarios" url="user/create" add={true}>
            <Grid container>
                {(adminQuery.isLoading)
                ?   <CargandoMedio titulo="Cargando Usuarios..." />
                :   <>
                    <BuscadorUsuarios termino={ termino } chageTermino={chageTermino} />
                    <TablaUserAdmin usuarios={adminQuery.data || []} chagePage={chagePage} page={page} />
                    </>
                }
            </Grid>

            <Box sx={{height:50}} />
        </DisenioPaginas>
    )
}
