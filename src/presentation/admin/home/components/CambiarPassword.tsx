
import { useState } from 'react';
import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { TFFormCambioPassword } from '../../../components';
import { iconos } from '../../../../data';
import { usePerfilUsuario } from '../../../../hooks';
import { ambos, igualQueCampo, minLongitud, requerido, todas } from '../../../../helpers';



export const CambiarPassword = () => {


    const [cargando, setCargando] = useState(false);
    const { handleChangePassword } = usePerfilUsuario();


    const form = useForm({
        defaultValues: { anterior: '', password: '', confirmarPassword: '' },
        onSubmit: async({ value }) => {
            setCargando(true);
            const resp = await handleChangePassword({ anterior: value.anterior, password: value.password });
            setCargando(false);

            if(resp) form.reset();
        },
    });


    const minimo6 = ambos(todas(requerido, minLongitud(6, 'Mínimo 6 letras')));


    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >
                <Grid item xs={12}>
                    <form.Field name="anterior" validators={minimo6}>
                        {(field) => <TFFormCambioPassword field={field} label="Contraseña Anterior" placeholder="Contraseña Anterior" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="password" validators={minimo6}>
                        {(field) => <TFFormCambioPassword field={field} label="Nuevo Contraseña" placeholder="Nuevo Contraseña" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="confirmarPassword" validators={ambos(todas(requerido, igualQueCampo('password', 'Las contraseñas no son iguales')))}>
                        {(field) => <TFFormCambioPassword field={field} label="Confirmar Contraseña" placeholder="Confirmar Contraseña" />}
                    </form.Field>
                </Grid>
            </Grid>


            <Grid container sx={{mt:3, mb:5, display:'flex', justifyContent:'center' }}>
                <Grid item xs={12} sm={6}>
                    {(!cargando)
                    ?   <Button type="submit" fullWidth variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                            Cambiar Password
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
