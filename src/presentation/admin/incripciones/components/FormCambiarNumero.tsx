
import { useForm } from '@tanstack/react-form';

import {Button, Grid } from '@mui/material';
import { TFTextField } from '../../../components';
import { useComponeteTemporadas, useImagenes } from '../../../../hooks';
import { ambos, renovarNuevoNumeroCompetencia, requerido } from '../../../../helpers';

import Swal from 'sweetalert2';





export const FormCambiarNumero = ({ sport, setSport }:any) => {


    const { toggleModalForm } = useImagenes();
    const { cambiarNumeroDeportista, activeNumero, clearActiveNumero } = useComponeteTemporadas();



    const form = useForm({
        defaultValues: {
            numero: activeNumero.numero_competencia || '',
            nombre: activeNumero.deportista.nombre || '', 
            categoria: activeNumero.categoria || '', 
            rama: activeNumero.rama || '', 
            patin: activeNumero.patin || '', 
        },
        onSubmit: ({ value }) => handleCambiarNumero(value),
    });



    const handleCambiarNumero = async(value: any) => {
        const resp = await Swal.fire({
            title: 'Cambio de numero',
            text: '¿Esta seguro de cambiar el numero al deportista.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await cambiarNumeroDeportista({ ...activeNumero, newNumero: value.numero });
            if( resp ){
                const resultado = renovarNuevoNumeroCompetencia(sport, resp)
                clearActiveNumero();
                setSport(resultado);
                toggleModalForm(false);
            }
        }
    }





    return (
        
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                <Grid item xs={12} >
                    <form.Field name="numero" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Nuevo numero" placeholder="Nuevo numero" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="nombre">
                        {(field) => <TFTextField field={field} label="Nombre Deportista" placeholder="Nombre Deportista" disabled />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="categoria">
                        {(field) => <TFTextField field={field} label="Categoria" placeholder="Categoria" disabled />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="rama">
                        {(field) => <TFTextField field={field} label="Rama" placeholder="Rama" disabled />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="patin">
                        {(field) => <TFTextField field={field} label="Tipo Patin" placeholder="Tipo Patin" disabled />}
                    </form.Field>
                </Grid>

                
                <Grid container sx={{ my:4, display:'flex', justifyContent:'center' }}>
                    <Grid item xs={ 12 } sm={ 6 }>
                        <Button type='submit' variant='contained' fullWidth>
                            Cambiar Numero
                        </Button>
                    </Grid>
                </Grid>


            </Grid>
        </form>


    )
    
}
