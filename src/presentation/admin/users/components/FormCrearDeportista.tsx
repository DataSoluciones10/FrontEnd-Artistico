
import { useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { AutocompleteMultiple, AutocompleteRegionCity, AutocompleteSimple, AutocompleteValor, AvatarScreen, DateFormScreen, SelectNormal, SelectSencillo, TextFormField, TextFormNumber } from '../../../components';

import { FormDeportista, Region } from '../../../../interfaces';
import { epsData, iconos, ramaData, tipoDocumento, tipoPatin } from '../../../../data';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';






export const FormCrearDeportista = ({ funcion, datos, update=false }:any) => {


    const { profesores } = useUsuarios();
    const { clubes } = useClubes();
    const { startLoadingCitys, citys, regiones } = useSistema();
    const { funcionImagen } = useImagenes();

    const [cargando, setCargando] = useState(false);



    const handleCrearInfo = async(value: FormDeportista, resetForm: any) => {
        setCargando(true);
        const resp = await funcion(value)
        setCargando(false);
        if(resp) {
            resetForm();
            funcionImagen(undefined);
        }
    }




    return (
            
        <Formik
            initialValues={datos}
            onSubmit={ ( values: FormDeportista, { resetForm } ) => {
                handleCrearInfo(values, resetForm);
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
                    club: Yup.array()
                            .min(1, 'Debe seleccionar por lo menos una organización')
                            .required('Campo Requerido'),
                    departamento: Yup.string()
                            .required('Campo Requerido'),
                    ciudad: Yup.string()
                            .required('Campo Requerido'),
                    rama: Yup.string()
                            .required('Campo Requerido'),
                    profesor: Yup.array()
                            .min(1, 'Debe seleccionar por lo menos una profesor')
                            .required('Campo Requerido'),
                    patin: Yup.string()
                            .required('Campo Requerido'),
                    fechaNacimiento: Yup.string()
                            .required('Campo Requerido'),
                    peso: Yup.string()
                            .required('Campo Requerido'),
                    talla: Yup.string()
                            .required('Campo Requerido'),
                    eps: Yup.string()
                            .required('Campo Requerido'),   
                    // informacion: Yup.string()
                    //         .required('Campo Requerido'), 
                })
            }
        >
        { (formik) => (
        <Form>
            <Grid container spacing={2} >

                {/* Componente de Cargar Imagen */}
                <AvatarScreen carpeta="deportistas"/>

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
                    <DateFormScreen
                        label="Fecha Nacimiento" 
                        placeholder='Fecha Nacimiento' 
                        name="fechaNacimiento"
                        value={formik.values.fechaNacimiento}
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
                        value={formik.values.departamento!}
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

                <Grid item xs={12} md={6}>
                    <AutocompleteSimple
                        label="Rama" 
                        placeholder="Rama"
                        fullWidth
                        name="rama"
                        options={ramaData}
                        value={formik.values.rama}
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <AutocompleteMultiple
                        label="Profesores" 
                        placeholder='Profesores' 
                        fullWidth
                        name="profesor"
                        options={profesores}
                        value={formik.values.profesor}
                    />
                </Grid>
                
                <Grid item xs={12} md={6}>
                    <AutocompleteSimple
                        label="Tipo de Patin" 
                        placeholder='Tipo de Patin' 
                        fullWidth
                        name="patin"
                        options={tipoPatin}
                        value={formik.values.patin}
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
                        label="Estatura" 
                        type="number" 
                        placeholder='1.50' 
                        fullWidth
                        name="talla"
                        signo="Mts"
                        end={true}
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextFormField
                        label="Peso" 
                        type="number" 
                        placeholder='10.5' 
                        fullWidth
                        name="peso"
                        signo="Kg"
                        end={true}
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <AutocompleteValor
                        label="EPS" 
                        placeholder='EPS' 
                        fullWidth
                        name="eps"
                        options={epsData}
                        value={formik.values.eps}
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextFormNumber
                        label="Mensualidad" 
                        autoComplete='off'
                        placeholder='Mensualidad' 
                        fullWidth
                        name="mensualidad"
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

                <Grid container sx={{display:'flex', justifyContent:'center', mt:3}}>
                    <Grid item xs={12} sm={8} sx={{width:'95%', mb:2}}>
                        <TextFormField
                            label="Información" 
                            type="text" 
                            placeholder='Información' 
                            fullWidth
                            name="informacion"
                            multiline
                            rows={3}
                        />
                    </Grid>
                </Grid>

                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={ 6 } sm={ 3 }>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                {update ? 'Editar' : 'Crear'}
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
