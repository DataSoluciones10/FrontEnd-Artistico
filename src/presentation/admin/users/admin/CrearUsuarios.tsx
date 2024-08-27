
import { useEffect } from 'react';

import { FormCrearUsuario } from '../components';
import { DisenioPaginas } from "../../../layouts";
import { Usuario } from '../../../../interfaces';

import { useImagenes, useSistema, useUsuarios } from '../../../../hooks';









export const CrearUsuarios = () => {


    const { crearUsuario } = useUsuarios();
    const { listadoRoles, listadoRegiones } = useSistema();
    const { imagen, funcionImagen } = useImagenes();




    useEffect(() => {
        listadoRoles();
        return () => {
            funcionImagen(undefined);
        }
    }, [])



    useEffect(() => {
        listadoRegiones();
    }, [])



    const handleCrearInfo = async(value: Usuario) => {
        const resp = await crearUsuario({...value, img: imagen});
        return resp;
    }



    const initialValues = {
        nombre: '', correo: '', tipo_documento: '', cedula: '', rol: '', movil: '', departamento: '', ciudad: '',
    }

    

    return (

        <DisenioPaginas titulo="Crear Usuario" url="user/all" add={false} subtitulo="Información de Usuario">

            {/* {(clubes.length < 1)
            ?   <NoClubScreen /> */}
                <FormCrearUsuario funcion={handleCrearInfo} datos={initialValues} />
            {/* } */}

        </DisenioPaginas>
    )
}
