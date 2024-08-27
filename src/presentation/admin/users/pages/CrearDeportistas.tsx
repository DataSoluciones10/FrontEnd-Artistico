
import { useEffect } from 'react';

import { DisenioPaginaClub } from "../../../layouts";
import { CargandoMedio, NoDatosBoton } from '../../../components';

import { FormDeportista } from '../../../../interfaces';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { FormCrearDeportista } from '../components';







export const CrearDeportistas = () => {


    const { startCrearDeportista, adminAndProfesores } = useUsuarios();
    const { clubes, isLoadingClub, startClubPorDirector } = useClubes();
    const { listadoRegiones } = useSistema();
    const { imagen, funcionImagen } = useImagenes();



    useEffect(() => {
        adminAndProfesores();
    }, [])


    useEffect(() => {
        startClubPorDirector();
    }, [])


    useEffect(() => {
        listadoRegiones();
        return () => funcionImagen(undefined);
    }, [])



    const handleCrearInfo = async(value: FormDeportista) => {
        const resp = await startCrearDeportista({...value, rol:'DEPORTISTA_ROL', img: imagen});
        return resp
    }


    if(isLoadingClub) {
        return (
            <DisenioPaginaClub titulo="Crear Deportista" url="/admin/deportistas/list" add={false} subtitulo="Información del Deportista">
                <CargandoMedio titulo="Cargando Formulario..." />
            </DisenioPaginaClub>
        )
    }



    const initialValues = {
        nombre: '', correo: '', tipo_documento: '', cedula: '', movil: '', club: [], departamento: '', ciudad: '', dias_pagos: '',
        rama: '', profesor: '', patin: '', fechaNacimiento: '', peso: '', talla: '', eps: '', informacion: '', mensualidad: '',
    }




    return (
        <DisenioPaginaClub titulo="Crear Deportista" url="/admin/deportistas/list" add={false} subtitulo="Información del Deportista">
            {(clubes.length < 1)
            ?   <NoDatosBoton
                    titulo='No tienes un club creado, por favor click en el boton para crear.'
                    boton='Crear Club'
                    url='/admin/club/create'
                />
            :   <FormCrearDeportista funcion={handleCrearInfo} datos={initialValues} />
            }
        </DisenioPaginaClub>
    )
}
