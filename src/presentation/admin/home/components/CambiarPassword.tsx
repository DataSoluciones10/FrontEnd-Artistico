import { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { Grid } from '@mui/material';
import Swal from 'sweetalert2';
import { BotonesAndCargando, TFFormCambioPassword } from '../../../components';
import { AuthService } from '../../../../services';
import { ambos, igualQueCampo, minLongitud, requerido, todas } from '../../../../helpers';


export const CambiarPassword = () => {

    const [cargando, setCargando] = useState(false);
    const minimo6 = ambos(todas(requerido, minLongitud(6, 'Mínimo 6 letras')));

    const form = useForm({
        defaultValues: { anterior: '', password: '', confirmarPassword: '' },
        onSubmit: async ({ value }) => {
            const { isConfirmed } = await Swal.fire({
                title: 'Cambiar Contraseña',
                text: '¿Está seguro de cambiar tu contraseña?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Sí',
            });
            if (!isConfirmed) return;
            setCargando(true);
            try {
                const { msg } = await AuthService.actualizarPassword({ anterior: value.anterior, password: value.password });
                Swal.fire('Exitoso', msg, 'success');
                form.reset();
            } catch (error: any) {
                Swal.fire('Error', error.message, 'error');
            } finally {
                setCargando(false);
            }
        },
    });

    return (
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2}>

                <Grid item xs={12}>
                    <form.Field name="anterior" validators={minimo6}>
                        {(field) => <TFFormCambioPassword field={field} label="Contraseña Anterior" placeholder="Contraseña Anterior" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="password" validators={minimo6}>
                        {(field) => <TFFormCambioPassword field={field} label="Nueva Contraseña" placeholder="Nueva Contraseña" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="confirmarPassword" validators={ambos(todas(requerido, igualQueCampo('password', 'Las contraseñas no son iguales')))}>
                        {(field) => <TFFormCambioPassword field={field} label="Confirmar Contraseña" placeholder="Confirmar Contraseña" />}
                    </form.Field>
                </Grid>

            </Grid>

            <Grid container sx={{ mt: 2 }}>
                <Grid item xs={12}>
                    <BotonesAndCargando cargando={cargando} titulo="Cambiar Contraseña" titulo2="Guardando..."
                        icon1="save" icon2="save" color="error" handleSubmit={form.handleSubmit}
                    />
                </Grid>
            </Grid>
        </form>
    );
};
