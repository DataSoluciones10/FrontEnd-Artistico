
import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';

import { Box, Button, Checkbox, CircularProgress, FormControlLabel, Grid, Link, Typography } from '@mui/material';
import { TFTextFieldIcon } from '../../components';
import { useAuthStore } from '../../../store';
import { LayoutAuth } from '../../layouts';
import { iconos } from '../../../data';
import { ambos, correo, minLongitud, requerido, todas } from '../../../helpers';





export const LoginScreen = () => {


    const loginUser = useAuthStore(state => state.startLoginUser);
    const [cargando, setCargando] = useState(false);
    

    const handleLogin = async({correo, password}:any) => {
        setCargando(true);
        await loginUser(correo, password);
        setCargando(false);
    }


    const form = useForm({
        defaultValues: { correo: '', password: '' },
        onSubmit: ({ value }) => handleLogin(value),
    });



    return (
    
        <LayoutAuth subtitle="Patinaje Artistico">
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container>

                    <Grid item xs={ 12 } sx={{mt:1}}>
                        <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                            {(field) => <TFTextFieldIcon field={field} label="Correo Electronico" type="email" placeholder="Correo Electronico" icono="correo" autoComplete="on" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={ 12 } sx={{mt:3}}>
                        <form.Field name="password" validators={ambos(todas(requerido, minLongitud(6, 'Mínimo 6 letras')))}>
                            {(field) => <TFTextFieldIcon field={field} label="Contraseña" type="password" placeholder="Contraseña" icono="password" />}
                        </form.Field>
                    </Grid>

                    <Grid container spacing={ 2 } 
                        sx={{ my:1, display:'flex', justifyContent:'space-between', alignItems:'center' }}
                    >
                        <Grid item xs={6}>
                            <FormControlLabel control={<Checkbox defaultChecked />} 
                                label="Recordarme" sx={{ color:"black" }} 
                            />
                        </Grid>
                        <Grid item xs={6} sx={{textAlign:'end'}}>
                            <Link component={ RouterLink } underline="hover" color='primary.main' to="/auth/res-password">
                                <Typography variant='body1' sx={{fontSize:15}}>¿Olvidaste tu Contraseña?</Typography>
                            </Link>
                        </Grid>
                    </Grid>
                    
                    <Grid container spacing={ 2 } sx={{ mb: 2, mt: 1 }}>
                        <Grid item xs={ 12 } sm={ 12 }>
                            <Button variant='contained' fullWidth type="submit"
                                sx={{color:"white", py:1.2}} startIcon={iconos['login']}
                            >
                                <Typography variant='body1'>Login</Typography>
                            </Button>
                        </Grid>
                    </Grid>

                    <Grid container sx={{ my:1, display:'flex', justifyContent:'center', alignItems:'center' }}>
                        <Grid item mr={1} >
                            <Typography variant='body2' color="text.secondary" >
                                ¿Eres Nuevo Usuario?  
                            </Typography>
                        </Grid>
                        <Grid item >
                            <Link component={ RouterLink } underline="hover" color='primary.main' to="/auth/register">
                                <Typography variant='body1'sx={{mt:-0.3}} >Registrarte aquí</Typography>
                            </Link>
                        </Grid>
                    </Grid>

                </Grid>
            </form>


            {(cargando) &&
                <Box sx={{ display:'flex', justifyContent:'center' }}>
                    <CircularProgress size={20} />
                </Box>
            }

        </LayoutAuth>
    )
}
