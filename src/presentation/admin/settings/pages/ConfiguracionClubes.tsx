
import { useEffect } from "react";

import { useConfiguracionClubStore } from "../../../../store";
import { DisenioPaginas } from "../../../layouts"
import { AcordionConfiguracionClub, FormularioConfiguracionClub } from "../components";
import { AlertaInformativa, CargandoMedio, ModalFormulario } from "../../../components";
import { useImagenes } from "../../../../hooks";
import Swal from "sweetalert2";








export const ConfiguracionClubes = () => {


    const { startListadoMisConfiguraciones, 
            configuracionesClub, 
            cargarConfiguraciones,
            activeConfiguracionClub,
            starActiveConfiguracion,
            startUpdateConfiguraciones } = useConfiguracionClubStore(); 
    const { toggleModalForm } = useImagenes();
    



    useEffect(() => {
        startListadoMisConfiguraciones();
    }, [])




    const cerrarModal = () => {
        toggleModalForm(false);
        starActiveConfiguracion(null);
    }




    const handleUpdateInfo = async(value: any) => {
        const resp = await Swal.fire({
            title: 'Actualizar Configuración',
            text: '¿Esta Seguro De Actualizar Este Configuarción.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await startUpdateConfiguraciones({...value, id: activeConfiguracionClub.id });
            if( resp ){
                toggleModalForm(false);
                return false;
            }
        }
    }




    const initialValues = activeConfiguracionClub
    ? {
        club: activeConfiguracionClub.club._id || '',
        corte_pago: activeConfiguracionClub.corte_pago || '',
        valor_pago: activeConfiguracionClub.valor_pago || '',
    }
    : {};





    if( cargarConfiguraciones ) {
        return (
            <DisenioPaginas titulo="Configuraciones" subtitulo="Automatizar mis configuraciones" url="setting/create" add={true}>
                <CargandoMedio titulo="Cargando Configuración..." />
            </DisenioPaginas>
        )
    }



    return (


        <DisenioPaginas titulo="Configuraciones" subtitulo="Automatizar mis configuraciones" url="setting/create" add={true}>


            {(configuracionesClub.length < 1)
            ?   <AlertaInformativa titulo="No hay configuraciones de club en el momento..."/>
            :   <>
                {configuracionesClub.map( (config: any) => (
                    <AcordionConfiguracionClub key={config.id} config={ config } />
                ))}
                </>
            }


            <ModalFormulario titulo="Editar Configuración" onClose={cerrarModal} valor={activeConfiguracionClub}>
                <FormularioConfiguracionClub funcion={handleUpdateInfo} datos={initialValues} update={true} sm={12} />
            </ModalFormulario>

        </DisenioPaginas>
    )
}
