
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';

import { useCompetencias, useComponeteTemporadas, useSistema } from '../../../../hooks';
import { CargandoMedio } from '../../../components';
import { FormTemporadas } from '../components';

import Swal from 'sweetalert2';







export const EditarTemporada = () => {


    const { temporada:temp } = useParams();
    const { startLoadingCitys, listadoRegiones } = useSistema();
    const { editarTemporada, listadoCompetencias, temporada } = useCompetencias();
    const { categoriasTemporada } = useComponeteTemporadas();

    const [temporadaCargada, setTemporadaCargada] = useState(false);
    const [semiprofesional, setSemiprofesional] = useState<any>(null);
    const [profesional, setProfesional] = useState<any>(null);
    const [ligados, setLigados] = useState<any>(null);


    const cargarCategorias = async() => {
        await setSemiprofesional( categoriasTemporada.find(item => item.titulo === 'SEMIPROFESIONAL') );
        await setProfesional( categoriasTemporada.find(item => item.titulo === 'PROFESIONAL') )
        await setLigados( categoriasTemporada.find(item => item.titulo === 'LIGADOS') )

        setTemporadaCargada(true);
    }

    

    useEffect(() => {
        if(categoriasTemporada){
            cargarCategorias();
        }
    }, [categoriasTemporada])




    useEffect(() => {
        if(temporada){
            startLoadingCitys(temporada.departamento);
        }
    }, [temporada])



    useEffect(() => {
        listadoCompetencias();
    }, [])
    


    useEffect(() => {
        listadoRegiones();
    }, [])




    const handleEditarTemporada = async(value: any) => {
        const resp = await Swal.fire({
            title: 'Actualizar Temporada',
            text: '¿Esta Seguro De Actualizar Esta Temporada.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await editarTemporada({...value, id:temp });
            if( resp ){
                return false;
            }
        }
    }



    const initialValues = useMemo(() => {
        if (!temporada) return {};
    
        const {nombre, competencia, ciudad, departamento, fechaInicio, fechaFin, fase, tipo_patin} = temporada;
        const _semiprofesional = semiprofesional ? semiprofesional : {};
        const _profesional = profesional ? profesional : {};
        const _ligados = ligados ? ligados : {};
    
        return {
            nombre, competencia, ciudad, departamento, fechaInicio, fechaFin, fase, tipo_patin,
            valor_d_semiprofesional: _semiprofesional.valor_deportista,
            valor_e_semiprofesional: _semiprofesional.valor_entidad,
            valor_d_profesional: _profesional.valor_deportista,
            valor_e_profesional: _profesional.valor_entidad,
            valor_d_ligados: _ligados.valor_deportista,
            valor_e_ligados: _ligados.valor_entidad,
        };
    }, [temporada, semiprofesional, profesional, ligados]);




    return (

        <>
            {(!temporadaCargada)
            ?   <CargandoMedio titulo='Cargando Temporada...' />
            :   <FormTemporadas funcion={handleEditarTemporada} datos={initialValues} update={true} />
            }
        </>

    )

    
}