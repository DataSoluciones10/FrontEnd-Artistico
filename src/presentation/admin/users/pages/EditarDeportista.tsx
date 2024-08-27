
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { DisenioPaginas } from "../../../layouts";
import { FormDeportista } from '../../../../interfaces';
import { CargandoMedio } from '../../../components';
import { FormCrearDeportista } from '../components';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';

import Swal from 'sweetalert2';





export const EditarDeportista = () => {

    const { id } = useParams();
    const { deportista, updateDeportista, adminAndProfesores, startDeportistaPorID, clearActiveDeportista } = useUsuarios();
    const { startLoadingCitys, listadoRegiones } = useSistema();
    const { startClubPorDirector } = useClubes();
    const { imagen, funcionImagen } = useImagenes();



    useEffect(() => {
        adminAndProfesores();
    }, [])



    useEffect(() => {
        listadoRegiones();
        return () => funcionImagen(undefined);
    }, [])


    useEffect(() => {
        startClubPorDirector();
    }, [])


    useEffect(() => {
        if( id ) { startDeportistaPorID(id) }
        return () => clearActiveDeportista();
    }, [id])



    useEffect(() => {
        if(deportista){
            funcionImagen(deportista.img);
            startLoadingCitys(deportista.departamento);
        }
        return () => funcionImagen(undefined);
    }, [deportista])




    const handleUpdateInfo = async(value: FormDeportista) => {
        const resp = await Swal.fire({
            title: 'Actualizar Deportista',
            text: '¿Esta Seguro De Actualizar Este Deportista.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await updateDeportista({...value, id, img: imagen});
            if( resp ){
                return false;
            }
        }
    }


    const initialValues = deportista
    ? {
        nombre: deportista?.nombre || '',
        correo: deportista?.correo || '',
        tipo_documento: deportista.tipo_documento ||'',
        cedula: deportista?.cedula || '',
        club: deportista?.club || [],
        movil: deportista?.movil || '',
        departamento: deportista?.departamento || '',
        ciudad: deportista?.ciudad || '',
        rama: deportista.deportista?.rama || '',
        profesor: deportista.deportista?.profesor || '',
        patin: deportista.deportista?.patin || '',
        fechaNacimiento: deportista.deportista?.fechaNacimiento || '',
        peso: deportista.deportista?.peso || '',
        talla: deportista.deportista?.talla || '',
        eps: deportista.deportista?.eps || '',                
        informacion: deportista.deportista?.informacion || '',
        mensualidad: deportista.deportista?.mensualidad || '',
        dias_pagos: deportista.dias_pagos || '',
        estado: deportista.estado || false,
    }
    : {};



    return (

        <DisenioPaginas titulo="Editar Deportista" url="deportistas/list" add={false} subtitulo="Información del Deportista">
            {(!deportista)
            ?   <CargandoMedio titulo="Cargando Información" />
            :   <FormCrearDeportista funcion={handleUpdateInfo} datos={initialValues} update={true} />
            }
        </DisenioPaginas>

    )
}
