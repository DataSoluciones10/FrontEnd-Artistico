
import { useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { AutocompleteMultiple, AutocompleteRegionCity, AvatarScreen, SelectNormal, SelectSencillo, TextFormField } from '../../../components';

import { Region, Usuario } from '../../../../interfaces';
import { iconos, tipoDocumento } from '../../../../data';
import { useClubes, useImagenes, useSistema } from '../../../../hooks';





export const FormCrearProfesor = ({ funcion, datos, update=false }:any) => {


    const { startLoadingCitys, citys, regiones } = useSistema();
    const { clubes } = useClubes();
    const { funcionImagen } = useImagenes();

    const [cargando, setCargando] = useState(false);





    const handleCrearInfo = async(value: Usuario, resetForm: any) => {
        setCargando(true);
        const resp = await funcion(value);
        if(resp) {
            resetForm();
            funcionImagen(undefined);
        }
        setCargando(false);
    }




    return (

        <Formik
                initialValues={datos}
                onSubmit={ ( values: Usuario, { resetForm } ) => {
                    handleCrearInfo(values, resetForm);
                }}
                validationSchema={
                    Yup.object({
                        nombre: Yup.string()
                                .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                                .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                                .required('Campo Requerido'),
                        cedula: Yup.string()
                                .required('Campo Requerido'),
                        tipo_documento: Yup.string()
                                .required('Campo Requerido'),
                        club: Yup.array()
                                .min(1, 'Debe seleccionar por lo menos una organización')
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
                <Grid container spacing={2} >

                    {/* Componente de Cargar Imagen */}
                    <AvatarScreen carpeta="usuarios"/>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Nombre Completo" 
                            type="text" 
                            placeholder='Nombre Completo' 
                            fullWidth
                            name="nombre"
                        />
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Correo Electronico" 
                            type="email" 
                            placeholder='Correo Electronico' 
                            fullWidth
                            name="correo"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <SelectSencillo
                            label="Tipo de Documento" 
                            type="text" 
                            placeholder='Tipo de Documento' 
                            fullWidth
                            name="tipo_documento"
                            options={tipoDocumento}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Cedula" 
                            type="number" 
                            placeholder='Cedula' 
                            fullWidth
                            name="cedula"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Telefono" 
                            type="number" 
                            placeholder='Telefono' 
                            fullWidth
                            name="movil"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <AutocompleteRegionCity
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
                            label="Ciudad" 
                            placeholder='Ciudad' 
                            fullWidth
                            name="ciudad"
                            options={citys}
                            value={formik.values.ciudad}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <AutocompleteMultiple
                            label="Organización" 
                            placeholder='Organización' 
                            fullWidth
                            name="club"
                            options={clubes}
                            value={formik.values.club}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Dias Pagos" 
                            type="number" 
                            placeholder='Dias Pagos' 
                            fullWidth
                            name="dias_pagos"
                        />
                    </Grid>

                    {(update) &&
                    <Grid item xs={12} sm={6}>
                        <SelectNormal
                            label="Estado" 
                            type="text" 
                            placeholder='Estado' 
                            fullWidth
                            name="estado"
                            options={[{name:'Activo', valor:true}, {name:'Inactivo', valor:false}]}
                        />
                    </Grid>
                    }

                    <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                        <Grid item xs={ 6 } sm={ 3 }>
                            {(!cargando) 
                            ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                    { (!update) ? 'Crear' : 'Editar' }
                                </Button>
                            :   <LoadingButton loading loadingPosition="start"
                                    startIcon={iconos['save']} variant="contained"
                                >
                                    Loading...
                                </LoadingButton>
                            }
                        </Grid>
                    </Grid>

                </Grid>
            </Form>
            )}
        </Formik>
    )
}
