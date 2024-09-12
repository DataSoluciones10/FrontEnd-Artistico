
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
    const [recreativo, setRecreativo] = useState<any>(null);
    const [novatosA, setNovatosA] = useState<any>(null);
    const [novatosB, setNovatosB] = useState<any>(null);
    const [novatosC, setNovatosC] = useState<any>(null);
    const [debutantes, setDebutantes] = useState<any>(null);



    const cargarCategorias = async() => {
        await setRecreativo( categoriasTemporada.find(item => item.titulo === 'RECREATIVO') );
        await setNovatosA( categoriasTemporada.find(item => item.titulo === 'NOVATOS-A') )
        await setNovatosB( categoriasTemporada.find(item => item.titulo === 'NOVATOS-B') )
        await setNovatosC( categoriasTemporada.find(item => item.titulo === 'NOVATOS-C') )
        await setDebutantes( categoriasTemporada.find(item => item.titulo === 'EFICIENCIA-DEBUTANTES') )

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
       

        const _recreativo = recreativo ? recreativo : {};
        const _novatosA = novatosA ? novatosA : {};
        const _novatosB = novatosB ? novatosB : {};
        const _novatosC = novatosC ? novatosC : {};
        const _debutantes = debutantes ? debutantes : {};
    
        return {
            nombre, competencia, ciudad, departamento, fechaInicio, fechaFin, fase, tipo_patin,
            valor_d_recreativo: _recreativo.valor_deportista,
            valor_e_recreativo: _recreativo.valor_entidad,
            valor_e_novatos_a: _novatosA.valor_deportista,
            valor_d_novatos_a: _novatosA.valor_entidad,
            valor_e_novatos_b: _novatosB.valor_deportista,
            valor_d_novatos_b: _novatosB.valor_entidad,
            valor_e_novatos_c: _novatosC.valor_deportista,
            valor_d_novatos_c: _novatosC.valor_entidad,
            valor_e_debutantes: _debutantes.valor_deportista,
            valor_d_debutantes: _debutantes.valor_entidad,
        };
    }, [temporada, recreativo, novatosA, novatosB, novatosC, debutantes]);




    return (

        <>
            {(!temporadaCargada)
            ?   <CargandoMedio titulo='Cargando Temporada...' />
            :   <FormTemporadas funcion={handleEditarTemporada} datos={initialValues} update={true} />
            }
        </>

    )

    
}