
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { DisenioPaginas } from "../../../layouts";
import { CargandoMedio } from '../../../components';

import { Usuario } from '../../../../interfaces';
import { useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { FormCrearUsuario } from '../components';

import Swal from 'sweetalert2';








export const EditarUsuario = () => {


    const { id } = useParams();
    const { usuario, startUsuarioPorID, infoActiveUsuario, updateUsuario } = useUsuarios();
    const { listadoRoles, startLoadingCitys, listadoRegiones} = useSistema();
    const { imagen, funcionImagen } = useImagenes();



    useEffect(() => {
        listadoRoles();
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
            title: 'Actualizar Usuario',
            text: '¿Esta Seguro De Actualizar Este Usuario.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await updateUsuario({...value, id, img: imagen});
            if( resp ){
                return false;
            }
        }
    }



    const initialValues = (usuario) 
    ?   {
            nombre: usuario.nombre || '',
            tipo_documento: usuario.tipo_documento || '',
            cedula: usuario.cedula || '',
            correo: usuario.correo || '',
            movil: usuario.movil || '',
            rol: usuario.rol || '',
            departamento: usuario.departamento._id || '',
            ciudad: usuario.ciudad._id || '',
            estado: usuario.estado || false,
        }
    :   {};





    return (

        <DisenioPaginas titulo="Editar Usuario" url="user/all" add={false} subtitulo="Información de Usuario">
            {(!usuario)
            ?   <CargandoMedio titulo="Cargando Información" />
            :   <FormCrearUsuario funcion={handleUpdateInfo} datos={initialValues} update={true} />
            }
        </DisenioPaginas>

    )
}
