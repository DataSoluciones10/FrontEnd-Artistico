
import { useState } from "react";

import { useQuery } from "@tanstack/react-query";
import { DeportistasService } from "../../../services";







export const useDeportistasXProfesor = () => {

    const [page, setPage] = useState(0);
    const [termino, setTermino] = useState('');


    const deportistasProfesorQuery = useQuery({
        queryKey: ['deportistas', { page, termino }], 
        queryFn: () => DeportistasService.listadoDeportistasXProfesor({ page, termino }),
    });


    const chagePage = (num: any) => {
        setPage(num - 1);
    }


    const chageTermino = (valor: string) => {
        setPage(0);
        setTermino(valor)
    }


    
    return {
        // Estados
        page,
        termino,

        // Properties
        deportistasProfesorQuery,

        // Metodos
        chagePage,
        setTermino,
        chageTermino
    }
}
