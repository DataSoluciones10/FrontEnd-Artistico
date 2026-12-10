import { useEffect } from 'react';

import { useForm } from '@tanstack/react-form';
import { Button, Grid } from '@mui/material';
import { TFSelect, TFTextField } from '../../../components';
import { useFaltasStore } from '../../../../store';
import { useImagenes } from '../../../../hooks';
import { ambos, minLongitud, requerido, requeridoBool, todas } from '../../../../helpers';

import Swal from 'sweetalert2';






export const FormCrearFaltas = () => {



    const { activeFalta, startSavingFalta, clearActiveFalta } = useFaltasStore();
    const { toggleModalForm } = useImagenes();


    const form = useForm({
        defaultValues: { nombre: '', descripcion: '', descontar: '' as any, descalificacion: '' as any },
        onSubmit: async({ value }) => {
            const resp = await Swal.fire({
                title: `${(activeFalta) ? 'Actualizar': 'Crear'} Falta`,
                text: `¿Esta seguro de ${(activeFalta) ? 'actualizar': 'crear'} esta falta?`,
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Si'
            });
            if( resp.value ) {
                await startSavingFalta({ ...value, id:(activeFalta) ? activeFalta.id : null });
                toggleModalForm(false);
                clearActiveFalta();
            }
        },
    });


    // Al editar: carga los datos de la falta
    useEffect(() => {
        if (activeFalta) {
            form.reset({
                nombre: activeFalta.nombre || '',
                descripcion: activeFalta.descripcion || '',
                descontar: activeFalta.descontar || 0,
                descalificacion: activeFalta.descalificacion || false,
            });
        }
    }, [activeFalta]);





    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                <Grid item xs={12}>
                    <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(7, 'El nombre debe de ser de 7 caracteres o mas')))}>
                        {(field) => <TFTextField field={field} label="Nombre de Falta" placeholder="Nombre de Falta" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="descripcion" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Descripción" placeholder="Descripción" multiline rows={3} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="descalificacion" validators={ambos(requeridoBool)}>
                        {(field) => <TFSelect field={field} label="Descalifica" options={[{ label:'Si', value:true }, { label:'No', value:false }]} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="descontar" validators={ambos(requeridoBool)}>
                        {(field) => <TFTextField field={field} label="Segundos a Descontar" type="number" placeholder="Segundos a Descontar" />}
                    </form.Field>
                </Grid>

                <Grid container sx={{ my:4, display:'flex', justifyContent:'center' }}>
                    <Grid item xs={ 12 } sm={ 6 }>
                        <Button variant='contained' fullWidth type='submit'>
                            { (activeFalta && Object.keys(activeFalta).length > 1)
                            ? 'Actualizar Falta'
                            : 'Crear Falta'
                            }
                        </Button>
                    </Grid>
                </Grid>

            </Grid>
        </form>


    )
}
