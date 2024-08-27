
import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { FormCambioPassword } from '../../../components';
import { useState } from 'react';
import { iconos } from '../../../../data';
import { usePerfilUsuario } from '../../../../hooks';



export const CambiarPassword = () => {


    const [cargando, setCargando] = useState(false);
    const { handleChangePassword } = usePerfilUsuario();



    const handleCambiarPassword = async(value: any, resetForm: any) => {
        setCargando(true);
        const resp = await handleChangePassword({ anterior: value.anterior, password: value.password });
        setCargando(false);
        
        if(resp) { resetForm() }
    }



    return (

        <Formik
            initialValues={{
                anterior: '',
                password: '',
                confirmarPassword: '',
            }}
            onSubmit={ ( values: any, { resetForm } ) => {
                handleCambiarPassword(values, resetForm);
            }}
            validationSchema={
                Yup.object({
                    anterior: Yup.string()
                            .min( 6, 'Mínimo 6 letras' )
                            .required('Campo Requerido'),
                    password: Yup.string()
                            .min( 6, 'Mínimo 6 letras' )
                            .required('Campo Requerido'),
                    confirmarPassword: Yup.string()
                            .oneOf([ Yup.ref('password') ], 'Las contraseñas no son iguales')
                            .required('Campo Requerido')
                })
            }
        >
            {() => (
            <Form>
                <Grid container spacing={2} >
                    <Grid item xs={12}>
                        <FormCambioPassword
                            name='anterior'
                            placeholder={'Contraseña Anterior'} 
                            label="Contraseña Anterior"
                            size='small'
                        /> 
                    </Grid>

                    <Grid item xs={12}>
                        <FormCambioPassword
                            name='password'
                            placeholder={'Nuevo Contraseña'} 
                            label="Nuevo Contraseña"
                            size='small'
                        /> 
                    </Grid>

                    <Grid item xs={12}>
                        <FormCambioPassword 
                            name='confirmarPassword'
                            placeholder={'Confirmar Contraseña'} 
                            label='Confirmar Contraseña'
                            size='small'
                        /> 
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

            </Form>
            )}
        </Formik>

    )
}
