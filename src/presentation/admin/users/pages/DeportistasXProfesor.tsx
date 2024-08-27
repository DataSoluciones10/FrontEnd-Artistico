
import { useState } from "react";

import { Box, Grid } from "@mui/material";
import { CargandoMedio } from "../../../components";
import { DisenioPaginas } from "../../../layouts";
import { useDeportistasXProfesor, } from "../../../../hooks";
import { BuscadorUsuarios, TablaMisDeportistas } from "../components";







export const DeportistasXProfesor = () => {


    const { deportistasProfesorQuery, chagePage, page, termino, chageTermino } = useDeportistasXProfesor();
    const [data, setData] = useState([]);




    return (

        <DisenioPaginas titulo="Listado de Deportistas" url="deportista/create" add={true}>

            <Grid container>
                {(deportistasProfesorQuery.isLoading)
                ?   <CargandoMedio titulo="Cargando Deportistas..." />
                :   <>
                        <BuscadorUsuarios termino={ termino } chageTermino={chageTermino} />

                        <TablaMisDeportistas deportistas={deportistasProfesorQuery?.data} 
                            chagePage={chagePage} page={page} selected={data} setSelected={setData}
                        />
                    </>
                }
            </Grid>

            <Box sx={{height:50}} />
        </DisenioPaginas>

    )
}
