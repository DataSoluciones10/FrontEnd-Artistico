
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FacturaDeportistaService } from "../../../services";





export const useFacturaFiltros = () => {


    const [page, setPage] = useState(0);
    const [termino, setTermino] = useState('');
    const [formValues, setFormValues] = useState({ inicio: '', final: '', pago: ''});
    const { inicio, final, pago } = formValues;



    const facturasXFiltrosTodos = useQuery({
        queryKey: ['factura-filtros', { inicio, final, pago, page }], 
        queryFn: () => FacturaDeportistaService.filtroFacturaXMeses({ inicio, final, pago, page }),
    });



    const chagePage = (num: any) => {
        setPage(num - 1);
    }


    const chageTermino = (valor: string) => {
        setPage(0);
        setTermino(valor)
    }



    const chageFormValues = ({ inicio, final, pago }:any) => {
        setPage(0);
        setFormValues({ inicio, final, pago });
    }



    return {
        // Estados
        termino,
        page,
        formValues,

        // Metodos
        facturasXFiltrosTodos,
        chagePage,
        chageTermino,
        chageFormValues,
    }
}
