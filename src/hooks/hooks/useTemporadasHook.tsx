
import { useNavigate } from "react-router-dom";
import { useValidarRoles } from "../validation/useValidarRoles";
import { useCompetencias } from "../store/useCompetencias";

import Swal from "sweetalert2";





export const useTemporadasHook = () => {


    const navigate = useNavigate();
    const { isAdminRol } = useValidarRoles();
    const { configurarTemporada } = useCompetencias();



    const handleChangeActivarTemporada = async(e:any, info:any) => {

        if( !isAdminRol() ) return;

        e.stopPropagation();
        const isActive = info.estado;
        const resp = await Swal.fire({
            title: (isActive) ? 'Desactivar Temporada' : 'Activar Temporada',
            text: `¿Esta Seguro De ${(isActive) ? 'Desactivar' : 'Activar'} Esta Temporada, Bloqueara Todas Las Demas.?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await configurarTemporada(info);
            if( resp ){
                return false;
            }
        }
    }




    const handleInfoTemporada = (uid:string) => {
        navigate(`/admin/${uid}/todo`);
    }







    return {
        handleChangeActivarTemporada,
        handleInfoTemporada,
    }


}