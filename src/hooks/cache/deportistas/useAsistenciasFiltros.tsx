
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AsistenciasService } from "../../../services";





export const useAsistenciasFiltros = () => {


    const [page, setPage] = useState(0);
    const [formValues, setFormValues] = useState({ inicio: '', final: '', rol: ''});
    const { inicio, final, rol } = formValues;



    const asistenciasXFiltrosTodos = useQuery({
        queryKey: ['factura-filtros', { inicio, final, rol, page }], 
        queryFn: () => AsistenciasService.filtroAsistenciasXMeses({ inicio, final, rol, page }),
    });


    const chagePage = (num: any) => {
        setPage(num - 1);
    }


    const chageFormValues = ({ inicio, final, rol }:any) => {
        setPage(0);
        setFormValues({ inicio, final, rol });
    }



    return {
        // Estados
        page,
        formValues,

        // Metodos
        asistenciasXFiltrosTodos,
        chagePage,
        chageFormValues,
    }
}
