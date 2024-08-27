
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { DisenioPaginas } from "../../../layouts";
import { FormEditarClub } from '../components';
import { CargandoMedio } from '../../../components';

import { useClubes, useImagenes, useSistema } from '../../../../hooks';
import { Club } from '../../../../interfaces';
import Swal from 'sweetalert2';
import { Box } from '@mui/material';







export const EditarMiClub = () => {

    const { id } = useParams();
    const { funcionImagen } = useImagenes();
    const { activeClub, startActiveClub, clearActiveClub, startUpdateClub } = useClubes();
    const { startLoadingCitys } = useSistema();



    useEffect(() => {
        if(id) { startActiveClub(id) }
        return () => clearActiveClub();
    }, [id])



    useEffect(() => {
        if(activeClub){
            funcionImagen(activeClub.img);
            startLoadingCitys(activeClub.departamento._id);
        }
    }, [activeClub])




    const handleUpdateInfo = async(value: Club) => {
        const resp = await Swal.fire({
            title: 'Actualizar Club',
            text: '¿Esta Seguro De Actualizar Este Club.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await startUpdateClub({...value, id });
            if( resp ){
                return false;
            }
        }
    }




    const initialValues = activeClub
    ? {
        nombre: activeClub.nombre ?? '',
        delegado: activeClub.delegado ?? '',
        entidad: activeClub.entidad ?? '',
        nit: activeClub.nit ?? '',
        correo: activeClub.correo ?? '',
        movil: activeClub.movil ?? '',
        departamento: activeClub.departamento._id ?? '',
        ciudad: activeClub.ciudad._id ?? '',
        descripcion: activeClub.descripcion ?? '',
        estado: activeClub.estado ?? false,
    }
    : {};





    return (

        <DisenioPaginas titulo="Editar Mi Entidad" url="club/miclub" add={false} subtitulo="Información de Entidad">
            {(!activeClub)
            ?   <CargandoMedio titulo="Cargando Club..." />
            :   <FormEditarClub funcion={handleUpdateInfo} datos={initialValues} update={true} />
            }

            <Box sx={{height:70}} />
        </DisenioPaginas>
    )
}
