
import { Link as RouterLink } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';
import { Button, Grid, Link, Typography } from '@mui/material';
import { LockOpen } from '@mui/icons-material';
import { TFTextFieldIcon } from '../../components';
import { LayoutAuth } from '../../layouts';
import { ambos, correo, requerido, todas } from '../../../helpers';




export const OlvidePasswordScreen = () => {


    const form = useForm({
        defaultValues: { correo: '' },
        onSubmit: ({ value }) => console.log(value),
    });


    return (

        <LayoutAuth subtitle="Patinaje Artistico">
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container>

                    <Grid item xs={ 12 } sx={{ mt: 2 }}>
                        <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                            {(field) => <TFTextFieldIcon field={field} label="Correo" type="email" placeholder="Tu Correo Electronico" icono="correo" />}
                        </form.Field>
                    </Grid>


                    <Grid container spacing={ 2 } sx={{ mb: 2, mt: 1 }}>
                        <Grid item xs={ 12 } sm={ 12 }>
                            <Button variant='contained' fullWidth
                                sx={{color:"white", py:1.2}} startIcon={<LockOpen  />}
                            >
                                <Typography variant='body1'>Restablecer Contraseña</Typography>
                            </Button>
                        </Grid>
                    </Grid>

                    <Grid container spacing={ 2 }
                        sx={{ my:1, display:'flex', justifyContent:'center' }}
                    >
                        <Grid item mr={-1} >
                            <Typography variant='body2' color="text.secondary" >
                                Ya soy usuario
                            </Typography>
                        </Grid>
                        <Grid item >
                            <Link component={ RouterLink } underline="hover"
                                    color='primary.main' to="/auth/login"
                            >
                                Iniciar Sesión
                            </Link>
                        </Grid>
                    </Grid>

                </Grid>
            </form>
        </LayoutAuth>

    )

}
