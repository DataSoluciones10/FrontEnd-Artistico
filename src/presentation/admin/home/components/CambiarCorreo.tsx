import { useState } from 'react';

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { TFTextField } from '../../../components';
import { iconos } from '../../../../data';
import { usePerfilUsuario } from '../../../../hooks';
import { ambos, correo, requerido, todas } from '../../../../helpers';



export const CambiarCorreo = ({ datos, update }:any) => {


    const [cargando, setCargando] = useState(false);
    const { handleChangeEmail } = usePerfilUsuario();


    const form = useForm({
        defaultValues: datos,
        onSubmit: async({ value }) => {
            setCargando(true);
            await handleChangeEmail(value.correo);
            setCargando(false);
        },
    });




    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} sx={{display:'flex', justifyContent:'center'}}>
                <Grid item xs={12} sm={8}>
                    <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                        {(field) => <TFTextField field={field} label="Correo Electronico" type="email" placeholder="Correo Electronico" />}
                    </form.Field>
                </Grid>
            </Grid>


            <Grid container sx={{mt:3, mb:5, display:'flex', justifyContent:'center'}}>
                <Grid item xs={12} sm={6}>
                    {(!cargando)
                    ?   <Button type="submit" fullWidth variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                            { (!update) ? 'Crear' : 'Editar' }
                        </Button>
                    :   <LoadingButton loading fullWidth loadingPosition="start"
                            startIcon={iconos['save']} variant="contained"
                        >
                            Loading...
                        </LoadingButton>
                    }
                </Grid>
            </Grid>

        </form>

    )

}
