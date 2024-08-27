
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generarTituloCategoriaTemporada } from "../../helpers";
import { useComponeteTemporadas } from "../store/useComponeteTemporadas";
import { useImagenes } from "../ui/useImagenes";


import Swal from "sweetalert2";





export const useAcordionHook = () => {

    const navigate = useNavigate();
    const { activeTipoPatin, cerrarFase } = useComponeteTemporadas();
    const { valorAcordion, toggleAcordion } = useImagenes();

    const [cargando, setCargando] = useState(false);



    const handleEnviarRuta = (url:string, tipo:string) => {
        navigate(`/admin/temporada/${url}/${tipo}`);
    }



    const handleIrPagos = (id:string) => {
        navigate(`/admin/temporada/${id}/pagos`);
    }



    const handleIniciartemporada = (categoria:string) => {
        navigate(`/admin/inicio/${categoria}/xpatin`);
    }



    const handleEditarInfo = (categoria:string) => {
        navigate(`/admin/categtemp/${categoria}/edit`);
    }




    const handleActivarTipoPatin = async(item:any) => {
        const isActive = item.estado;
        const resp = await Swal.fire({
            title: (isActive) ? 'Desactivar tipo patin' : 'Activar tipo patin',
            text: `¿Esta seguro de ${(isActive) ? 'desactivar' : 'activar'} este tipo de patin.?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await activeTipoPatin(item);
            if( resp ){
                return false;
            }
        }
    }



    
    const updateFaseXPatin = async(item:any) => {
        const resp = await Swal.fire({
            title: `Cerrar Fase ${generarTituloCategoriaTemporada(item.fases)}`,
            text: `¿Esta seguro de cerrar esta fase?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            setCargando(true);
            await cerrarFase(item);
            setCargando(false);
        }
    }



    const handleDesplegarAcordion = (valor: string) => {
        if( valor === valorAcordion ) 
            return toggleAcordion(false);

        toggleAcordion(valor);
    }





    return {
        // Estado
        cargando,

        handleEnviarRuta,
        handleIrPagos,
        handleIniciartemporada,
        handleActivarTipoPatin,
        updateFaseXPatin,
        handleDesplegarAcordion,
        handleEditarInfo,
    }





}
