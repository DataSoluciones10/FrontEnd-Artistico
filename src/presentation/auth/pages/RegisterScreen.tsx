
import { useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Region } from '../../../interfaces';
import { Button, Grid, Link, Typography } from '@mui/material';
import { AutocompleteRegionCity, SelectSencillo, TextFormField } from '../../components';
import { LayoutAuth } from '../../layouts';
import { documentoMayor, iconos } from '../../../data';
import { useSistema } from '../../../hooks';
import { UsuariosService } from '../../../services';








export const RegisterScreen = () => {


    const navigate = useNavigate();
    const { startLoadingCitys, citys, regiones } = useSistema();
    const { listadoRegiones } = useSistema();



    useEffect(() => {
        listadoRegiones();
    }, [])




    const handleRegistrar = async(values:any) => {
        const resp = await UsuariosService.createDesdeRegister(values);
        if( resp ) {
            navigate('/auth/login');
        }
    }




    return (

        <LayoutAuth subtitle="Patinaje Artistico">
            <Formik
                initialValues={{
                    nombre: '',
                    tipo_documento: '',
                    cedula: '',
                    correo: '',
                    movil: '',
                    departamento: '',
                    ciudad: '',
                }}
                onSubmit={ (values) => {
                    handleRegistrar(values);
                }}
                validationSchema={
                    Yup.object({
                        nombre: Yup.string()
                            .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                            .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                            .required('Campo Requerido'),
                        tipo_documento: Yup.string()
                                .required('Campo Requerido'),
                        cedula: Yup.string()
                                .required('Campo Requerido'),
                        correo: Yup.string()
                                .email('Revise el formato del correo')
                                .required('Campo Requerido'),
                        movil: Yup.string()
                                .max(10, 'El movil debe de ser maximo de 10 caracteres')
                                .min(10, 'El movil debe de ser minimo de 10 caracteres')
                                .required('Campo Requerido'),
                        departamento: Yup.string()
                                .required('Campo Requerido'),
                        ciudad: Yup.string()
                                .required('Campo Requerido'),
                    })
                }
            >
                { (formik) => (
                <Form>
                    <Grid container spacing={2}>
                        <Grid item xs={ 12 }>
                            <TextFormField
                                label="Nombre Completo" 
                                type="text" 
                                placeholder='Nombre Completo' 
                                fullWidth
                                name="nombre"
                                autoComplete="off"
                                size="small"
                            />
                        </Grid>

                        <Grid item xs={ 12 }>
                            <TextFormField
                                label="Correo Electronico" 
                                type="email" 
                                placeholder='Correo Electronico' 
                                fullWidth
                                name="correo"
                                autoComplete="on"
                                size="small"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <SelectSencillo
                                label="Tipo de Documento" 
                                type="text" 
                                placeholder='Tipo de Documento' 
                                fullWidth
                                name="tipo_documento"
                                options={documentoMayor}
                                size="small"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                size="small"
                                label="Cedula" 
                                type="number" 
                                placeholder='Cedula' 
                                fullWidth
                                name="cedula"
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextFormField
                                size="small"
                                label="Telefono" 
                                type="number" 
                                placeholder='Telefono' 
                                fullWidth
                                name="movil"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <AutocompleteRegionCity
                                size="small"
                                label="Departamento" 
                                placeholder='Departamento' 
                                fullWidth
                                name="departamento"
                                options={regiones}
                                handleFunction={ (value: Region) => startLoadingCitys(value.id!) }
                                value={formik.values.departamento}
                            />
                        </Grid>  

                        <Grid item xs={12} sm={6}>
                            <AutocompleteRegionCity
                                size="small"
                                label="Ciudad" 
                                placeholder='Ciudad' 
                                fullWidth
                                name="ciudad"
                                options={citys}
                                value={formik.values.ciudad}
                            />
                        </Grid>


                        <Grid item xs={12} sx={{my:2}}>
                            <Button variant='contained' fullWidth type='submit'
                                sx={{color:"white", py:1.2}} startIcon={iconos['login']}
                            >
                                <Typography variant='body1'>Registro</Typography>
                            </Button>
                        </Grid>


                        <Grid container spacing={2} sx={{my:1, display:'flex', justifyContent:'center'}}>
                            <Grid item mr={-1}>
                                <Typography variant='body2' color="text.secondary" >
                                    ¿Ya tienes una cuenta?
                                </Typography>
                            </Grid>
                            <Grid item >
                                <Link component={ RouterLink } underline="hover" color='primary.main' to="/auth/login">
                                    <Typography variant='body1'sx={{mt:-0.3}} >Iniciar Sesión</Typography>
                                </Link>
                            </Grid>
                        </Grid>
                    </Grid>
                </Form>
                )}
            </Formik>
        </LayoutAuth>
    )

    
}
