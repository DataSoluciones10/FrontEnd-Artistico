
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { DisenioPaginas } from "../../../layouts";
import { FormDeportista } from '../../../../interfaces';
import { CargandoMedio } from '../../../components';
import { useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { FormCrearArbitros } from '../components';

import Swal from 'sweetalert2';





export const EditarArbitro = () => {

    const { id } = useParams();
    const { usuario, startUsuarioPorID, infoActiveUsuario, editarArbitro } = useUsuarios();
    const { startLoadingCitys, listadoRegiones } = useSistema();
    const { imagen, funcionImagen } = useImagenes();


    useEffect(() => {
        listadoRegiones();
        return () => funcionImagen(undefined);
    }, [])



    useEffect(() => {
        if(id) {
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




    const handleUpdateInfo = async(value: FormDeportista) => {
        const resp = await Swal.fire({
            title: 'Actualizar Arbitro',
            text: '¿Esta Seguro De Actualizar Este Arbitro.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await editarArbitro({...value, id, img: imagen});
            if( resp ){
                return false;
            }
        }
    }


    const initialValues = useMemo(() => {
        if (!usuario) return {};
    
        return {
            nombre: usuario.nombre || '',
            correo: usuario.correo || '',
            tipo_documento: usuario.tipo_documento ||'',
            cedula: usuario.cedula || '',
            movil: usuario.movil || '',
            departamento: usuario.departamento._id || '',
            ciudad: usuario.ciudad._id || '',
            estado: usuario.estado || false,
            patin: usuario.asignacion_arbitro?.patin || '',
            competencia: usuario.asignacion_arbitro?.competencia || '',
        };
    }, [usuario]);



    return (

        <DisenioPaginas titulo="Editar Arbitro" url="arbitros/all" add={false} subtitulo="Información del Arbitro">
            {(!usuario)
            ?   <CargandoMedio titulo="Cargando Información" />
            :   <FormCrearArbitros funcion={handleUpdateInfo} datos={initialValues} update={true} />
            }
        </DisenioPaginas>

    )
}
