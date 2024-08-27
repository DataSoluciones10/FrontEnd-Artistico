
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { DisenioPaginas } from "../../../layouts";
import { useCompetencias, usePruebasCache } from "../../../../hooks";
import { CargandoMedio } from "../../../components";
import { TablaResulPruebasXEntidad } from "../components";




export const RegistroPruebasXEntidad = () => {


    const { entidad } = useParams();
    const { inscripcionClub, inscripcionClubXId, clearIncripcioneClub } = useCompetencias();
    const { pruebasXEntidadQuery } = usePruebasCache();


    

    useEffect(() => {
        if(entidad) { inscripcionClubXId(entidad) }
        return () => clearIncripcioneClub();
    }, [entidad])



    return (

        <DisenioPaginas add={false} url={1} subtitulo="Información de pruebas"
            titulo={`Reporte pruebas ${(inscripcionClub) ? inscripcionClub.entidad.nombre : 'Club...'}`}
        >

            {(pruebasXEntidadQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando resultados..." />
            :   <>
                {pruebasXEntidadQuery.data.map( (pruebas:any) => (
                    <TablaResulPruebasXEntidad key={pruebas.tipoPrueba} pruebas={pruebas} />
                ))
                }
                </>
            }

        </DisenioPaginas>
    )
}
