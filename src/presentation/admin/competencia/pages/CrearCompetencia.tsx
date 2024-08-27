
import { useEffect } from 'react';
import { Competencia } from '../../../../interfaces';

import { DisenioPaginas } from "../../../layouts";
import { FormCrearCompetencia } from '../components';
import { useCompetencias, useImagenes, useSistema } from '../../../../hooks';






export const CrearCompetencia = () => {


    const { crearCompetencia } = useCompetencias();
    const { listadoRegiones } = useSistema();
    const { imagen, funcionImagen } = useImagenes();



    useEffect(() => {
        listadoRegiones();
        return () => {
            funcionImagen(undefined);
        }
    }, [])


    const handleCrearInfo = async(value: Competencia) => {
        const resp = await crearCompetencia({...value, img: imagen});
        if(resp) {
            return true;
        }
        return false;
    }


    const initialValues = { nombre: '', nit: '', representante: '', movil: '', departamento: '', ciudad: '', tipo_competencia: '' }

    

    return (
        <DisenioPaginas titulo="Crear Competencia" url={1} add={false} subtitulo="Información de Competencia">
            <FormCrearCompetencia funcion={handleCrearInfo} datos={initialValues} />
        </DisenioPaginas>
    )
    
}
