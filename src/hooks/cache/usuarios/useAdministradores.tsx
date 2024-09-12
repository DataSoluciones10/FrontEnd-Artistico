
import { useCallback, useState } from "react";

import { useQuery } from "@tanstack/react-query";
import { UsuariosService } from "../../../services";







export const useAdministradores = () => {


    const [page, setPage] = useState(0);
    const [termino, setTermino] = useState('');


    const adminQuery = useQuery({
        queryKey: ['administradores', { page, termino }], 
        queryFn: () => UsuariosService.listadoUsuarios({ page, termino }),
    });



    const chagePage = useCallback((num: any) => {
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
        adminQuery,

        // Metodos
        chagePage,
        setTermino,
        chageTermino
    }
}
