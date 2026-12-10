
import { useParams } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';

import {Button, Grid } from '@mui/material';
import { bancos } from '../../../../data';
import { ImagenDoc, TFAutocompleteSimple, TFInputPrecio, TFTextField } from '../../../components';
import { useComponeteTemporadas, useImagenes } from '../../../../hooks';
import { ambos, requerido } from '../../../../helpers';

import Swal from 'sweetalert2';





export const FormCrearAbonoEntidad = () => {


    const { insclub, categoria } = useParams();
    const { imagen, funcionImagen, toggleModalForm } = useImagenes();
    const { crearAbonoEntidad } = useComponeteTemporadas();


    const form = useForm({
        defaultValues: { medio: '', valor: '', observacion: '' },
        onSubmit: async({ value }) => {
            const resp = await Swal.fire({
                title: 'Crear Abono',
                text: '¿Esta Seguro De Crear Este Abono.?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Si'
            });
            if( resp.value ) {
                const resp = await crearAbonoEntidad({...value, id: insclub, img: imagen, categoria });
                if( resp ){
                    toggleModalForm(false);
                    form.reset();
                    funcionImagen(undefined);
                }
            }
        },
    });





    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
        <Grid container spacing={2} >

            <ImagenDoc carpeta='abono_entidad' />


            <Grid item xs={12} sm={12}>
                <form.Field name="medio" validators={ambos(requerido)}>
                    {(field) => <TFAutocompleteSimple field={field} label="Medio de Pago" options={bancos} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={12}>
                <form.Field name="valor" validators={ambos(requerido)}>
                    {(field) => <TFInputPrecio field={field} label="Valor" />}
                </form.Field>
            </Grid>

            <Grid item xs={12} >
                <form.Field name="observacion" validators={ambos(requerido)}>
                    {(field) => <TFTextField field={field} label="Observación" placeholder="Observación" multiline rows={2} />}
                </form.Field>
            </Grid>



            <Grid container sx={{ my:4, display:'flex', justifyContent:'center' }}>
                <Grid item xs={ 12 } sm={ 6 }>
                    <Button type='submit' variant='contained' fullWidth>
                        Crear Abono
                    </Button>
                </Grid>
            </Grid>


        </Grid>
        </form>


    )

}
