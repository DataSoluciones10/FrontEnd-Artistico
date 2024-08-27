
import { DisenioPaginas } from "../../../layouts";
import { FormularioConfiguracionClub } from '../components';
import { useConfiguracionClubStore } from '../../../../store';






export const CrearConfiguracionClub = () => {


    const { startCrearConfiguraciones } = useConfiguracionClubStore();



    const handleCrearInfo = async(value: any) => {
        const resp = await startCrearConfiguraciones(value);        
        return resp;        
    }




    const initialValues = {
        club: '',
        corte_pago: '',
        valor_pago: '',
    }




    return (
        <DisenioPaginas titulo="Crear Configuración" url="setting/director" add={false} subtitulo="Información de configuración">
            <FormularioConfiguracionClub funcion={handleCrearInfo} datos={initialValues} />
        </DisenioPaginas>

    )
}
