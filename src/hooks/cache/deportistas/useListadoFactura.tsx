
import { useState } from "react";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AbonoFacturaService, FacturaDeportistaService } from "../../../services";
import Swal from "sweetalert2";



interface Props {
    estado?: string | null;
}



export const useListadoFactura = ({ estado=null }:Props) => {


    const queryClient = useQueryClient();
    const [page, setPage] = useState(0);
    const [termino, setTermino] = useState('');


    const pagosDeportistaQuery = useQuery({
        queryKey: ['pagos-deportista', { estado, termino, page }], 
        queryFn: () => FacturaDeportistaService.listFacturasXClubes({ estado, termino, page }),
    });



    const mutationFactura = useMutation({
        mutationFn: (data) => AbonoFacturaService.createAbonoFactura(data),
        onSuccess: (factura) => {
            queryClient.setQueryData(
                ['pagos-deportista', { estado, termino, page }],
                (old:any) => {
                    Swal.fire('Exitoso', 'Pago Realizado', 'success');
                    if(!old) return [factura];

                    return old.map((cacheFactura:any) => {
                        if (cacheFactura.id === factura.id) {
                            cacheFactura = { ...factura };
                        }
                        return cacheFactura;
                    });
                    // .filter((cacheFactura:any) => cacheFactura.estado_cobrar === estado)
                }
            )
        },
        onError: (error) => {
            Swal.fire('Error', error.message, 'error');
        }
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
        pagosDeportistaQuery,
        mutationFactura,
        chagePage,
        chageTermino,
    }
}
