
import { useCallback, useState } from "react";

import { useQuery } from "@tanstack/react-query";
import { DeportistasService } from "../../../services";







export const useDeportistas = () => {


    const [page, setPage] = useState(0);
    const [termino, setTermino] = useState('');


    const deportistasQuery = useQuery({
        queryKey: ['deportistas', { page, termino }], 
        queryFn: () => DeportistasService.listadoMisDeportistas({ page, termino }),
    });



    const chagePage = useCallback((num: any) => {
        // if( deportistasQuery.data?.length === 0 ) return;
        setPage(num - 1);
    }, [])



    const chageTermino = useCallback((valor: string) => {
        setPage(0);
        setTermino(valor)
    }, [])


    
    return {
        // Estados
        page,
        termino,

        // Properties
        deportistasQuery,

        // Metodos
        chagePage,
        setTermino,
        chageTermino
    }
}
