
import { useState } from "react";
import { useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";
import { InscripcionService } from "../../../services";







export const useInscricionesCompetencia = () => {

    const { id } = useParams();

    const [page, setPage] = useState(0)
    const [termino, setTermino] = useState('')


    const chagePage = (num: any) => {
        setPage(num - 1);
    }

    const chageTermino = (valor: string) => {
        setPage(0);
        setTermino(valor)
    }


    const inscripcionesQuery = useQuery({
        queryKey: ['inscripciones', { page, termino, id }], 
        queryFn: () => InscripcionService.listadoXTemporadaXPatin({ page, termino, id }),
    });

    
    
    return {
        // Estados
        page,
        termino,

        // Properties
        inscripcionesQuery,

        // Metodos
        chagePage,
        setTermino,
        chageTermino
    }
}
