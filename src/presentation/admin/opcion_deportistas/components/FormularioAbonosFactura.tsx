
import { useState } from 'react';

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { TFAutocompleteSimple, TFDateField, TFInputPrecio, TFTextField } from '../../../components';
import { bancos, iconos } from '../../../../data';
import { useImagenes, useListadoFactura, useUsuarios } from '../../../../hooks';
import { ambos, requerido } from '../../../../helpers';






export const FormularioAbonosFactura = () => {



    const { usuario } = useUsuarios();
    const { toggleModalForm } = useImagenes();
    const { mutationFactura } = useListadoFactura({estado: (usuario) ? usuario.estado_cobrar : null});

    const [cargando, setCargando] = useState(false);


    const form = useForm({
        defaultValues: {
            nombre: (usuario) ? usuario.deportista.nombre : '',
            mes: (usuario) ? usuario.mes_pago : '',
            medio_pago: '',
            valor: '',
            fecha_pago: '',
        },
        onSubmit: ({ value }) => {
            setCargando(true);
            mutationFactura.mutate({ ...value, user: usuario.deportista._id || usuario.deportista.id });
            setCargando(false);

            form.reset();
            toggleModalForm(false);
        },
    });




    return (
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                <Grid item xs={12}>
                    <form.Field name="nombre">
                        {(field) => <TFTextField field={field} label="Deportista" placeholder="Deportista" disabled />}
                    </form.Field>
                </Grid>

                {(!usuario) &&
                <Grid item xs={12}>
                    <form.Field name="mes" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Mes de Pago" placeholder="Mes de Pago" disabled />}
                    </form.Field>
                </Grid>
                }

                <Grid item xs={12} sm={12}>
                    <form.Field name="fecha_pago" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha de Pago" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={12}>
                    <form.Field name="medio_pago" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="Medio de Pago" options={bancos} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={12}>
                    <form.Field name="valor" validators={ambos(requerido)}>
                        {(field) => <TFInputPrecio field={field} label="Valor" />}
                    </form.Field>
                </Grid>

                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={ 6 } sm={ 3 }>
                        {(!cargando)
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                {false ? 'Editar' : 'Crear'}
                            </Button>
                        :   <LoadingButton loading loadingPosition="start"
                                startIcon={iconos['save']} variant="contained"
                            >
                                Loading...
                            </LoadingButton>
                        }
                    </Grid>
                </Grid>
            </Grid>
        </form>
    )
}
