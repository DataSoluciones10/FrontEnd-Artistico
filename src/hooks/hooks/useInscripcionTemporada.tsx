

import { useState } from "react";
import { useUsuarios } from "../store/useUsuarios";
import { useImagenes } from "../ui/useImagenes";
import { useCompetencias } from "../store/useCompetencias";
import { useComponeteTemporadas } from "../store/useComponeteTemporadas";
import { DescargasService } from "../../services";
import { descargarArchivoExcel } from "../../helpers";

import Swal from "sweetalert2";







export const useInscripcionTemporada = () => {


    const { modalFormDosToggle, toggleModalForm } = useImagenes();
    const { clearActiveDeportista } = useUsuarios();
    const { numeroHistoricoID, clearActiveNumero } = useComponeteTemporadas();
    const { clearInscripcionExtraordinarias } = useCompetencias();
    
    const [cargando, setCargando] = useState(false);
    const [data, setData] = useState<any>([]);

    

    const handleEliminarInscripciones = async() => {

        const resp = await Swal.fire({
            title: 'Eliminar Inscripciones',
            text: '¿Esta Seguro De Eliminar Estas Inscripciones.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            setCargando(true);
            const newDatos = data.map((item:any) => {
                const { club_inscrito, estado, invitado, createdAt, updatedAt, categoria_temporada, id, ...resto } = item;
                return {
                    ...resto,
                    deportista: item.deportista.nombre,
                    entidad: item.entidad.nombre,
                    invitado: (invitado) ? 'SI' : 'NO',
                    numero_competencia: item.numero_competencia.numero_competencia,
                    competencia: categoria_temporada.competencia.nombre,
                    temporada: categoria_temporada.temporada.nombre
                }
            });
            const datos = await DescargasService.descargarDataExcel(newDatos);
            descargarArchivoExcel(datos.data);
            setCargando(false);
            // if( resp ){
            //     setData([]);
            //     return false;
            // }
        }
    }




    const handleDescargarArchivo = async(temporada:any) => {
        const resp = await Swal.fire({
            title: 'Descargar Inscripciones',
            text: '¿Esta Seguro De Descargar Todas Las Inscripciones.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            setCargando(true);
            const datos = await DescargasService.descargarDataExcel(temporada);
            descargarArchivoExcel(datos.data, 'inscripciones');
            setCargando(false);
        }
    }
    


    const handleCambiarNumero = (e:any, d:any) => {
        e.stopPropagation()
        if(d.numero_competencia) {
            numeroHistoricoID(d.numero_competencia._id);
            toggleModalForm(true);
        }
    }




    const handleCrearNuevoDeportista = () => {
        modalFormDosToggle(true);
    }



    const cerrarModal = () => {
        modalFormDosToggle(false);
        clearActiveDeportista();
        clearInscripcionExtraordinarias();
    }



    const cerrarModalTabla = () => {
        toggleModalForm(false);
        clearActiveNumero();
    }






    return {
        // Estados
        cargando,
        data,
        setData,

        // Metodos
        handleEliminarInscripciones,
        handleDescargarArchivo,
        handleCrearNuevoDeportista,
        handleCambiarNumero,
        cerrarModal,
        cerrarModalTabla,
    }
}
