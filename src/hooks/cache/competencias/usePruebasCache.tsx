
import { useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";
import { PruebasService } from "../../../services";






export const usePruebasCache = () => {


    const { id, entidad } = useParams();




    const pruebasXEntidadQuery = useQuery({
        queryKey: ['pruebasxentidad', { categoria:id, entidad }], 
        queryFn: () => PruebasService.pruebasXCategoriaAndEntidad({ categoria:id, entidad })
    });

    

    // const generalXCompetenciaQuery = useQuery({
    //     queryKey: ['general', { body }], 
    //     queryFn: () => PruebasService.generalCompetenciaXFiltros(body)
    // });




    return {
        // Properties
        pruebasXEntidadQuery,
    }
}

