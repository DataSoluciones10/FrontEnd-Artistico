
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
        valor_d_recreativo: '',
        valor_e_recreativo: '',
        valor_e_novatos_a: '',
        valor_d_novatos_a: '',
        valor_e_novatos_b: '',
        valor_d_novatos_b: '',
        valor_e_novatos_c: '',
        valor_d_novatos_c: '',
        valor_e_debutantes: '',
        valor_d_debutantes: '',
    }



    

    return (

        <DisenioPaginas titulo="Crear Temporada" url={`competencia/${compe}/temporadas`} add={false} subtitulo="Información de Temporada">
            <FormTemporadas funcion={handleCrearInfo} datos={initialValues} update={false} />
        </DisenioPaginas>
    )
}
