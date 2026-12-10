
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { DisenioPaginas } from "../../../layouts";
import { CargandoMedio, TFSelect, TFTextField } from '../../../components';

import { iconos } from '../../../../data';
import { useSistema } from '../../../../hooks';
import { ambos, maxLongitud, minLongitud, requerido, requeridoBool, todas } from '../../../../helpers';

import Swal from 'sweetalert2';





export const ActualizarRol = () => {


    const { id } = useParams();
    const { rol, startRolPorID, clearActiveRol, editarRol } = useSistema();



    useEffect(() => {
        if( id ) {
            startRolPorID(id);
        }
        return () => clearActiveRol();
    }, [id])


    const form = useForm({
        defaultValues: { nombre: '', name: '', estado: false },
        onSubmit: async({ value }) => {
            const resp = await Swal.fire({
                title: 'Actualizar Rol',
                text: '¿Esta Seguro De Actualizar Este Rol.?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Si'
            });
            if( resp.value ) {
                const resp = await editarRol({...value, id});
                if( resp ){
                    console.log('hacer accion');
                }
            }
        },
    });


    // Carga los datos del rol cuando llegan
    useEffect(() => {
        if( rol ) form.reset({ nombre: rol.nombre ?? '', name: rol.name ?? '', estado: rol.estado || false });
    }, [rol]);




    return (

        <DisenioPaginas titulo="Editar Rol" url="rol/list" add={false} subtitulo="Información de Rol">
            {(!rol)

            ?   <CargandoMedio titulo="Cargando Información" />

            :   <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container spacing={2} >

                    <Grid item xs={12} sm={6}>
                        <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                            {(field) => <TFTextField field={field} label="Nombre del Rol" placeholder="Nombre del Rol" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="name" validators={ambos(requerido)}>
                            {(field) => <TFTextField field={field} label="Full Rol" placeholder="Full Rol" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="estado" validators={ambos(requeridoBool)}>
                            {(field) => <TFSelect field={field} label="Estado" options={[{ label:'Activo', value:true }, { label:'Inactivo', value:false }]} />}
                        </form.Field>
                    </Grid>

                    <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                        <Grid item xs={ 6 } sm={ 3 }>
                            <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                Editar
                            </Button>
                        </Grid>
                    </Grid>

                </Grid>
                </form>
            }
        </DisenioPaginas>


    )


}
