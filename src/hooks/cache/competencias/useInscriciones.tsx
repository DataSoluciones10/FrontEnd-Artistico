
import { useState } from "react";
import { useParams } from "react-router-dom";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { InscripcionService } from "../../../services";
import Swal from "sweetalert2";







export const useInscriciones = () => {

    const { id } = useParams();
    const queryClient = useQueryClient();

    const [page, setPage] = useState(0)
    const [termino, setTermino] = useState('')


    const chagePage = (num: any) => {
        setPage(num - 1);
    }


    const chageTermino = (valor: string) => {
        setPage(0);
        setTermino(valor)
    }



    const inscripcionesXEntidadTemporada = useQuery({
        queryKey: ['inscriXclub', { page, termino, id }], 
        queryFn: () => InscripcionService.listadoXTemporadaXEntidad({ page, termino, id }),
    });




    const mutationInscripcion = useMutation({
        mutationFn: (id:string) => InscripcionService.eliminarInscripcionXProfesor(id),

        onSuccess: (inscripcion) => {
            queryClient.setQueryData(
                ['inscriXclub', { page, termino, id }],
                (old:any) => {
                    Swal.fire('Exitoso', 'Inscripción Eliminada', 'success');
                    if(!old) return [inscripcion];

                    return old.filter((cacheInscripcion:any) => cacheInscripcion.id !== inscripcion.id);
                }
            )
        },

        onError: (error) => {
            Swal.fire('Error', error.message, 'error');
        }
    });

    


    
    
    return {
        // Estados
        page,
        termino,

        // Properties
        inscripcionesXEntidadTemporada,
        mutationInscripcion,

        // Metodos
        chagePage,
        setTermino,
        chageTermino
    }
}
