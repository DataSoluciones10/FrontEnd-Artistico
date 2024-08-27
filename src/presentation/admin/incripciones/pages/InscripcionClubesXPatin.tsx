
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { DisenioPaginas } from "../../../layouts"
import { AlertaInformativa, CargandoMedio } from "../../../components";
import { useCompetencias } from "../../../../hooks";
import { TablaInscripcionClubEscuela } from "../components";






export const InscripcionClubesXPatin = () => {


    const { id } = useParams();
    const { clearTodasIncripcionesClub, listadoInscripcionesClub, inscripcionesClubes, cargarInscripcionClub } = useCompetencias();


    useEffect(() => {
        if( id ) {
            listadoInscripcionesClub(id);
        }
        return () => clearTodasIncripcionesClub();
    }, [id]);




    if(cargarInscripcionClub) {
        return (
            <DisenioPaginas titulo="Clubes y Esculas" url={1} add={false} subtitulo="Información de Clubes y Escuelas">
                <CargandoMedio titulo="Cargando Clubes y Escuelas..." />
            </DisenioPaginas>
        )
    }



    return (

        <DisenioPaginas titulo="Clubes y Esculas" url={1} add={false} subtitulo="Información de Clubes y Escuelas">
            {(inscripcionesClubes.length > 0) 
            ?   <>
                    {/* <BuscarCampo1 label="Buscar Deportista..." /> */}
                    <TablaInscripcionClubEscuela club={inscripcionesClubes} />
                </>
                : <AlertaInformativa titulo="No hay clubes o escuelas inscritos por el momento..."/>
            }
        </DisenioPaginas>
    )
}
