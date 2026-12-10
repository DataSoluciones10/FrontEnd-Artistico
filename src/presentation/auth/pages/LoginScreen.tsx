
import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useForm } from '@tanstack/react-form';
import { Box, Checkbox, FormControlLabel, Grid, Link, Typography } from '@mui/material';
import { BotonesAndCargando, TFFormCambioPassword, TFTextFieldIcon } from '../../components';
import { useAuthStore } from '../../../store';
import { LayoutAuth } from '../../layouts';
import { ambos, correo, minLongitud, requerido, todas } from '../../../helpers';


export const LoginScreen = () => {

    const loginUser = useAuthStore(state => state.startLoginUser);
    const [cargando, setCargando] = useState(false);

    const form = useForm({
        defaultValues: { correo: '', password: '' },
        onSubmit: async ({ value }) => {
            setCargando(true);
            await loginUser(value.correo, value.password);
            setCargando(false);
        },
    });

    return (
        <LayoutAuth subtitle="Bienvenido de nuevo">
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }} noValidate>
                <Grid container rowSpacing={{ xs:1.8, sm:2.5 }}>

                    <Grid item xs={12}>
                        <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                            {(field) => (
                                <TFTextFieldIcon
                                    field={field}
                                    label="Correo electrónico"
                                    type="email"
                                    placeholder="tu@correo.com"
                                    fullWidth
                                    icono="correo"
                                    position="start"
                                    autoComplete="email"
                                    size="small"
                                />
                            )}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12}>
                        <form.Field name="password" validators={ambos(todas(requerido, minLongitud(6, 'Mínimo 6 caracteres')))}>
                            {(field) => (
                                <TFFormCambioPassword
                                    field={field}
                                    label="Contraseña"
                                    placeholder="••••••••"
                                    size="small"
                                    icono="password"
                                />
                            )}
                        </form.Field>
                    </Grid>

                    {/* Recordarme + Olvidé */}
                    <Grid item xs={12}>
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: 1,
                        }}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        defaultChecked
                                        size="small"
                                        sx={{ color:'primary.main', '&.Mui-checked':{color:'primary.main'}, p:0.5 }}
                                    />
                                }
                                label={
                                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.secondary', fontSize: 13 }}>
                                        Recordarme
                                    </Typography>
                                }
                            />
                            <Link
                                component={RouterLink}
                                to="/auth/res-password"
                                underline="none"
                                sx={{
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: 'primary.main',
                                    transition: 'color 200ms ease',
                                    '&:hover': { color: 'secondary.main' },
                                }}
                            >
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </Box>
                    </Grid>

                    {/* Botón */}
                    <Grid item xs={12}>
                        <BotonesAndCargando
                            cargando={cargando}
                            titulo="Iniciar Sesión"
                            titulo2="Ingresando..."
                            icon1="login"
                            icon2="login"
                            esSubmit
                            pay={1.3}
                            radius={12}
                        />
                    </Grid>

                    {/* Divisor + link registro */}
                    {/* <Grid item xs={12}>
                        <Divider sx={{ mb:1.7 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: 13 }}>
                                ¿No tienes cuenta?
                            </Typography>
                            <Link
                                component={RouterLink}
                                to="/auth/register"
                                underline="none"
                                sx={{ fontSize: 13, fontWeight: 600, color: 'primary.main', '&:hover': { color: 'secondary.main' } }}
                            >
                                Regístrate aquí
                            </Link>
                        </Box>
                    </Grid> */}

                </Grid>
            </form>
        </LayoutAuth>
    );
};
