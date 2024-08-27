
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { DisenioPaginas } from "../../../layouts";
import { CargandoMedio } from '../../../components';
import { FormCrearProfesor } from '../components';
import { Usuario } from '../../../../interfaces';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';

import Swal from 'sweetalert2';






export const EditarProfesor = () => {


    const { id } = useParams();
    const { usuario, startUsuarioPorID, infoActiveUsuario, actualizarProfesor } = useUsuarios();
    const { startClubPorDirector } = useClubes();
    const { startLoadingCitys, listadoRegiones } = useSistema();
    const { imagen, funcionImagen } = useImagenes();



    useEffect(() => {
        startClubPorDirector();
    }, [])



    useEffect(() => {
        listadoRegiones();
    }, [])

    

    useEffect(() => {
        if( id ) {
            startUsuarioPorID(id);
        }
        return () => infoActiveUsuario(null);
    }, [id])



    useEffect(() => {
        if(usuario){
            funcionImagen(usuario.img);
            startLoadingCitys(usuario.departamento._id);
        }
        return () => funcionImagen(undefined);
    }, [usuario])




    const handleUpdateInfo = async(value: Usuario) => {
        const resp = await Swal.fire({
            title: 'Actualizar Profesor',
            text: '¿Esta Seguro De Actualizar Este Profesor.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await actualizarProfesor({...value, id, img: imagen});
            if( resp ){
                return false;
            }
        }
    }


    const initialValues = usuario
    ? {
        nombre: usuario.nombre || '',
        cedula: usuario.cedula || '',
        tipo_documento: usuario.tipo_documento || '',
        club: usuario.club || [],
        correo: usuario.correo || '',
        movil: usuario.movil || '',
        departamento: usuario.departamento._id || '',
        ciudad: usuario.ciudad._id || '',
        dias_pagos: usuario.dias_pagos || '',
        estado: usuario.estado || false,
    }
    : {};



    return (

        <DisenioPaginas titulo="Editar Profesor" url="profesores/list" add={false} subtitulo="Información de Profesor">
            {(!usuario)

            ?   <CargandoMedio titulo="Cargando Información" />
            :   <FormCrearProfesor funcion={handleUpdateInfo} datos={initialValues} update={true} />
            
            }
        </DisenioPaginas>

    )
}
