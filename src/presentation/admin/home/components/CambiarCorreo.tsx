
import { useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { TextFormField } from '../../../components';
import { Usuario } from '../../../../interfaces';
import { iconos } from '../../../../data';
import { usePerfilUsuario } from '../../../../hooks';



export const CambiarCorreo = ({ datos, update }:any) => {


    const [cargando, setCargando] = useState(false);
    const { handleChangeEmail } = usePerfilUsuario();



    const handleCrearInfo = async(value: Usuario) => {
        setCargando(true);
        await handleChangeEmail(value.correo);
        setCargando(false);
    }




    return (

        <Formik
            initialValues={datos}
            onSubmit={ ( values: Usuario ) => {
                handleCrearInfo(values);
            }}
            validationSchema={
                Yup.object({
                    correo: Yup.string()
                        .email('Revise el formato del correo')
                        .required('Campo Requerido'),
                    
                })
            }
        >
            {() => (
            <Form>
                <Grid container spacing={2} sx={{display:'flex', justifyContent:'center'}}>
                    <Grid item xs={12} sm={8}>
                        <TextFormField
                            label="Correo Electronico" 
                            type="email" 
                            placeholder='Correo Electronico' 
                            fullWidth
                            name="correo"
                            size='small'
                        />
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

            </Form>
            )}
        </Formik>

    )

}
