
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { DisenioPaginas } from "../../../layouts";
import { CargandoMedio } from '../../../components';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { FormEditarDeportistaAdmin } from '../components';

import Swal from 'sweetalert2';








export const EditarDeportistaAdmin = () => {


    const { id } = useParams();
    const { listadoClubes } = useClubes();
    const { deportista, startDeportistaPorID, clearActiveDeportista } = useUsuarios();

    const { listadoRoles, startLoadingCitys, listadoRegiones} = useSistema();
    const { funcionImagen } = useImagenes();


    useEffect(() => {
        listadoRoles();
    }, [])

    

    useEffect(() => {
        listadoRegiones();
    }, [])


    useEffect(() => {
        listadoClubes();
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




    const handleUpdateInfo = async(value: any) => {
        const resp = await Swal.fire({
            title: 'Actualizar Usuario',
            text: '¿Esta Seguro De Actualizar Este Usuario.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            console.log(value)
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

        <DisenioPaginas titulo="Editar Deportista" url="deportistas/all" add={false} subtitulo="Información de Deportista">
            {(!deportista)
            ?   <CargandoMedio titulo="Cargando Información" />
            :   <FormEditarDeportistaAdmin funcion={handleUpdateInfo} datos={initialValues} update={true} />
            }
        </DisenioPaginas>

    )
}
