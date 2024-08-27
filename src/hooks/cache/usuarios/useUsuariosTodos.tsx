
import { useState } from "react";

import { useQuery } from "@tanstack/react-query";
import { DeportistasService } from "../../../services";







export const useUsuariosTodos = () => {

    const [page, setPage] = useState(0);
    const [termino, setTermino] = useState('');



    const todoDeportistasQuery = useQuery({
        queryKey: ['deportistas-todo', { page, termino }], 
        queryFn: () => DeportistasService.todosLosDeportistas({ page, termino }),
    });



    const chagePage = (num: any) => {
        // if( deportistasQuery.data?.length === 0 ) return;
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
        todoDeportistasQuery,
        // Metodos
        chagePage,
        setTermino,
        chageTermino
    }
}
