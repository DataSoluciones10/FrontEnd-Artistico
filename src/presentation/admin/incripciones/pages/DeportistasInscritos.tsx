
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { Box } from "@mui/material";
import { DisenioPaginas } from "../../../layouts";
import { useCompetencias, useInscriciones } from "../../../../hooks";
import { BuscadorGlobal, CargandoMedio } from "../../../components";
import { TablaMisDeportistasInscritos } from "../components";






export const DeportistasInscritos = () => {



    const { id } = useParams();
    const { inscripcionClub, inscripcionClubXId } = useCompetencias();
    const { inscripcionesXEntidadTemporada, chagePage, page, termino, chageTermino } = useInscriciones();



    useEffect(() => {
        if( id ) {
            inscripcionClubXId(id);
        }
    }, [id]);
    

    


    return (

        <DisenioPaginas titulo="Mis deportistas inscritos" url="inscripcion/misins" add={false} subtitulo={(inscripcionClub) 
            ? `Temporada: ${inscripcionClub?.categoria_temporada?.temporada.nombre}, Patin: ${inscripcionClub?.patin}`
            : "Cargando información" }
        >


            {(inscripcionesXEntidadTemporada.isLoading)
            ?   <CargandoMedio titulo="Cargando Inscripciones..." />
            :   <>
                    <BuscadorGlobal label="Buscar deportista..." termino={ termino } chageTermino={chageTermino} />
                    {/* <TablaInscripcionesXPatin  data={data} setData={setData}  page={ page } 
                        deportistas={inscripcionesXEntidadTemporada?.data}  chagePage={ chagePage }
                    /> */}
                    <TablaMisDeportistasInscritos page={ page }  chagePage={ chagePage }
                        deportistas={inscripcionesXEntidadTemporada?.data}  
                    />
                </>
            }

            <Box sx={{height:70}} />
        </DisenioPaginas>

    )
}
