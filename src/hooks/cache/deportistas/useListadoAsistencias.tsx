
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AsistenciasService } from "../../../services";





export const useListadoAsistencias = ({ rol }:any) => {


    const [page, setPage] = useState(0);
    const [termino, setTermino] = useState('');


    const asistenciaXProfesorQuery = useQuery({
        queryKey: ['asistencia-diaria', { page, rol, termino }], 
        queryFn: () => AsistenciasService.listAsistenciaXProfesor({ rol, page, termino }),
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
        termino,
        page,

        // Metodos
        asistenciaXProfesorQuery,
        chagePage,
        chageTermino,
    }
}


