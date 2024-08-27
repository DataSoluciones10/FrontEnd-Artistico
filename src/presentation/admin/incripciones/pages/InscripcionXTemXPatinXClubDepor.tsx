
import { useState } from "react";

import { BuscadorGlobal, CargandoMedio } from "../../../components";
import { DisenioPaginas } from "../../../layouts";
import { useInscriciones } from "../../../../hooks";
import { TablaInscripcionesXPatin } from "../components";




export const InscripcionXTemXPatinXClubDepor = () => {


    const { inscripcionesXEntidadTemporada, chagePage, page, termino, chageTermino } = useInscriciones();
    const [data, setData] = useState<any>([]);



    return (

        <DisenioPaginas titulo="Deportistas por entidad" url={1} add={false} subtitulo="Información de deportistas por entidad">

            {(inscripcionesXEntidadTemporada.isLoading)
            ?   <CargandoMedio titulo="Cargando Deportistas..." />
            :   <>
                    <BuscadorGlobal label="Buscar deportista..." termino={ termino } chageTermino={chageTermino} />
                    <TablaInscripcionesXPatin  data={data} setData={setData}  page={ page } 
                        deportistas={inscripcionesXEntidadTemporada?.data}  chagePage={ chagePage }
                    />
                </>
            }

        </DisenioPaginas>
    )
        
}
