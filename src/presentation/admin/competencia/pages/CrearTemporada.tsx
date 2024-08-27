
import { useEffect } from 'react';
import { useParams } from "react-router-dom";

import { DisenioPaginas } from "../../../layouts";
import { FormTemporadas } from '../components';
import { useCompetencias, useSistema } from '../../../../hooks';




export const CrearTemporada = () => {


    const { competencia:compe } = useParams(); 
    const { crearTemporada } = useCompetencias();
    const { listadoRegiones } = useSistema();



    useEffect(() => {
        listadoRegiones();
    }, [])


    

    const handleCrearInfo = async(value: any) => {
        const resp = await crearTemporada({...value, competencia: compe});
        if(resp) {
            return true;
        }
    }



    const initialValues = { 
        nombre: '', 
        competencia: '', 
        ciudad: '', 
        departamento: '', 
        fechaInicio: '', 
        fechaFin: '', 
        tipo_patin: [],
        valor_d_semiprofesional: '',
        valor_e_semiprofesional: '',
        valor_d_profesional: '',
        valor_e_profesional: '',
        valor_d_ligados: '',
        valor_e_ligados: '',
    }



    return (

        <DisenioPaginas titulo="Crear Temporada" url={`competencia/${compe}/temporadas`} add={false} subtitulo="Información de Temporada">
            <FormTemporadas funcion={handleCrearInfo} datos={initialValues} update={false} />
        </DisenioPaginas>
    )
}
