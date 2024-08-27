
import { useEffect, useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Region } from '../../../../interfaces';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { AutocompleteMultipleNombre, AutocompleteNombre, AutocompleteRegionCity, DateFormScreen, TextFormField, TextFormNumber } from '../../../components';
import { useCompetencias, useSistema } from '../../../../hooks';
import { iconos } from '../../../../data';





export const FormTemporadas = ({ funcion, datos, update=false }:any) => {


    const { competencias } = useCompetencias();
    const { startLoadingCitys, citys, listadoRegiones, regiones, categoriasPatin, listadoCategoriaPatin } = useSistema();
    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        listadoRegiones();
    }, [])



    useEffect(() => {
        listadoCategoriaPatin();
    }, [])




    const handleCrearInfo = async(value: any, resetForm: any) => {
        setCargando(true);
        const resp = await funcion({ ...value });
        if(resp) {
            resetForm();
        }
        setCargando(false);
    }





    return (

        <Grid sx={{pt:1}}>
            <Formik
                initialValues={ datos }
                onSubmit={ ( values: any, { resetForm } ) => {
                    handleCrearInfo(values, resetForm);
                }}
                validationSchema={
                    Yup.object({
                        nombre: Yup.string()
                                .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                                .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                                .required('Campo Requerido'),
                        departamento: Yup.string()
                                .required('Campo Requerido'),
                        ciudad: Yup.string()
                                .required('Campo Requerido'),
                        fechaInicio: Yup.string()
                                .required('Campo Requerido'),
                        fechaFin: Yup.string()
                                .required('Campo Requerido'),
                        tipo_patin: Yup.array()
                                .min(1, 'Debe seleccionar por lo menos una categoria de patin')
                                .required('Campo Requerido'),  
                        valor_d_semiprofesional: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('SEMIPROFESIONAL'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_semiprofesional: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('SEMIPROFESIONAL'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_d_profesional: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('PROFESIONAL'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_profesional: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('PROFESIONAL'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_d_ligados: Yup.string().when('tipo_patin', {
                            is: (value:any) => value && value.includes('LIGADOS'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_ligados: Yup.string().when('tipo_patin', {
                            is: (value:any) => value && value.includes('LIGADOS'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                    })
                }
            >


            {(formik) => (
            <Form>
                <Grid container spacing={2} >

                    {(update) &&
                    <Grid item xs={12} md={6}>
                        <AutocompleteNombre
                            bloqueo={true}
                            label="Competencia" 
                            placeholder='Competencia' 
                            fullWidth
                            name="competencia"
                            options={competencias}
                            value={formik.values.competencia}
                        />
                    </Grid>
                    }

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Nombre de temporada" 
                            type="text" 
                            placeholder='Nombre de temporada' 
                            fullWidth
                            name="nombre"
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

                    <Grid item xs={12} sm={6}>
                        <DateFormScreen
                            label="Fecha de Inicio" 
                            placeholder='Fecha de Inicio' 
                            name="fechaInicio"
                            value={formik.values.fechaInicio}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <DateFormScreen
                            label="Fecha Fin Temporada" 
                            placeholder='Fecha Fin Temporada' 
                            name="fechaFin"
                            value={formik.values.fechaFin}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <AutocompleteMultipleNombre
                            label="Patin a Correr" 
                            placeholder='Patin a Correr' 
                            fullWidth
                            name="tipo_patin"
                            options={categoriasPatin}
                            value={formik.values.tipo_patin}
                        />
                    </Grid>

                    {(formik.values.tipo_patin?.includes('SEMIPROFESIONAL')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Semiprofesional" 
                                placeholder='Costo Entidad Semiprofesional'
                                name='valor_e_semiprofesional'
                                value={formik.values.valor_e_semiprofesional}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Semiprofesional" 
                                placeholder='Costo Deportista Semiprofesional'
                                name='valor_d_semiprofesional'
                                value={formik.values.valor_d_semiprofesional}
                            />
                        </Grid>
                    </>
                    }

                    {(formik.values.tipo_patin?.includes('PROFESIONAL')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Profesional" 
                                placeholder='Costo Entidad Profesional'
                                name='valor_e_profesional'
                                value={formik.values.valor_e_profesional}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Profesional" 
                                placeholder='Costo Deportista Profesional'
                                name='valor_d_profesional'
                                value={formik.values.valor_d_profesional}
                            />
                        </Grid>
                    </>
                    }

                    {(formik.values.tipo_patin?.includes('LIGADOS')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Ligados" 
                                placeholder='Costo Entidad Ligados'
                                name='valor_e_ligados'
                                value={formik.values.valor_e_ligados}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Ligados" 
                                placeholder='Costo Deportista Ligados'
                                name='valor_d_ligados'
                                value={formik.values.valor_d_ligados}
                            />
                        </Grid>
                    </>
                    }



                    <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                        <Grid item xs={ 6 } sm={ 3 }>
                            {(!cargando) 
                            ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                    {(update) ? 'Editar' : 'Crear'}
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
        </Grid>
    )
}
