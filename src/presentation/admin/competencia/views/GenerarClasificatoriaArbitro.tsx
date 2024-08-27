
import { useEffect } from "react";

import { useComponeteTemporadas } from "../../../../hooks";
import { useAuthStore } from "../../../../store";
import { DisenioSinBotones } from "../../../layouts";
import { GruposDeClasificatoria } from "./GruposDeClasificatoria";
import { AlertaInformativa } from "../../../components";








export const GenerarClasificatoriaArbitro = () => {


    const usuario = useAuthStore(state => state.usuario);
    const { categoriXArbitros, categoriaTem } = useComponeteTemporadas();



    useEffect(() => {
        if(usuario && usuario.asignacion_arbitro) {
            categoriXArbitros({ 
                competencia: usuario?.asignacion_arbitro.competencia._id, 
                patin: usuario?.asignacion_arbitro.patin 
            })
        }
    }, [usuario]);

    

    return (
        <DisenioSinBotones titulo="Series Clasificatorias" subtitulo="Series clasificatorias por competencia">
            {(categoriaTem)
            ?   <GruposDeClasificatoria id={categoriaTem.id} />
            :   <AlertaInformativa titulo="No hay series de clasificatoria por el momento..."/>
            }
        </DisenioSinBotones>
    )
}
