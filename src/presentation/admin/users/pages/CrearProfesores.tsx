
import { useEffect } from 'react';

import { Usuario } from '../../../../interfaces';
import { DisenioPaginaClub } from '../../../layouts';
import { CargandoMedio, NoDatosBoton } from '../../../components';

import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { FormCrearProfesor } from '../components';





export const CrearProfesores = () => {


    const { crearProfesores } = useUsuarios();
    const { listadoRegiones } = useSistema();
    const { clubes, isLoadingClub, startClubPorDirector } = useClubes();
    const { imagen, funcionImagen } = useImagenes();



    useEffect(() => {
        listadoRegiones();
        return () => {
            funcionImagen(undefined);
        }
    }, [])



    useEffect(() => {
        startClubPorDirector();
    }, [])



    const handleCrearInfo = async(value: Usuario) => {
        const resp = await crearProfesores({...value, rol:'PROFESOR_ROL', img: imagen});
        return resp;
    }



    if(isLoadingClub) {
        return (
            <DisenioPaginaClub titulo="Crear Profesor" url="/admin/profesores/list" add={false} subtitulo="Información del Profesor">
                <CargandoMedio titulo="Cargando Formulario..." />
            </DisenioPaginaClub>
        )
    }



    const initialValues = { nombre: '', cedula: '', tipo_documento: '', correo: '', 
        movil: '', departamento: '', ciudad: '', dias_pagos: '',
    }




    return (

        <DisenioPaginaClub titulo="Crear Profesor" url="/admin/profesores/list" add={false} subtitulo="Información del Profesor">
            {(clubes.length < 1)
            ?   <NoDatosBoton
                    titulo='No tienes un club creado, por favor click en el boton para crear.'
                    boton='Crear Club'
                    url='/admin/club/create'
                />
            :   <FormCrearProfesor funcion={handleCrearInfo} datos={initialValues} />
            }
        </DisenioPaginaClub>
    )
}
