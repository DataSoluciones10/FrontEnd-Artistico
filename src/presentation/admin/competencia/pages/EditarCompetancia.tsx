
import { useEffect } from 'react';
import { useParams } from "react-router-dom";

import { Competencia } from '../../../../interfaces';
import { DisenioPaginas } from "../../../layouts";
import { FormCrearCompetencia } from '../components';
import { CargandoMedio } from '../../../components';
import { useCompetencias, useImagenes, useSistema } from '../../../../hooks';

import Swal from 'sweetalert2';




export const EditarCompetancia = () => {


    const { id } = useParams(); 
    const { imagen, funcionImagen } = useImagenes();
    const { competencia, startUpdateCompetencia, clearCompetencia, startCompenciaPorID } = useCompetencias();
    const { startLoadingCitys, listadoRegiones } = useSistema();



    useEffect(() => {
        listadoRegiones();
    }, [])


    
    useEffect(() => {
        if(competencia){
            funcionImagen(competencia.img);
            startLoadingCitys(competencia.departamento);
        }
        return () => funcionImagen(undefined);
    }, [competencia])




    useEffect(() => {
        if( id ) {
            startCompenciaPorID(id);
        }
        return () => clearCompetencia();
    }, [id])




    const handleUpdateInfo = async(value: Competencia) => {
        const resp = await Swal.fire({
            title: 'Actualizar Competencia',
            text: '¿Esta Seguro De Actualizar Esta Competencia.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await startUpdateCompetencia({...value, id, img: imagen});
            if( resp ){
                return false;
            }
        }
    }



    const initialValues = competencia
    ?   {
            nombre: competencia.nombre ?? '',
            nit: competencia.nit ?? '',
            movil: competencia.movil ?? '',
            departamento: competencia.departamento ?? '',
            ciudad: competencia.ciudad ?? '',
            estado: competencia.estado || false,
            representante: competencia.representante || '',
            tipo_competencia: competencia.tipo_competencia || '',
        }
    : {};



    return (

        <DisenioPaginas titulo="Editar Competencia" url="competencia/miss" add={false} subtitulo="Información de Competencia">

            {(!competencia)
            ?   <CargandoMedio titulo="Cargando Información" />
            :    <FormCrearCompetencia funcion={handleUpdateInfo} datos={initialValues} update={true} />
            }

        </DisenioPaginas>
    )
}
