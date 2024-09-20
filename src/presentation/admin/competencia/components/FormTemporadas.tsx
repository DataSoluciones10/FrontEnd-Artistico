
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
                        valor_d_recreativo: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('RECREATIVO'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_recreativo: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('RECREATIVO'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_d_departamental: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('RECREATIVO'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_departamental: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('RECREATIVO'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_novatos_a: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('NOVATOS-A'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_d_novatos_a: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('NOVATOS-A'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_novatos_b: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('NOVATOS-B'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_d_novatos_b: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('NOVATOS-B'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_novatos_c: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('NOVATOS-C'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_d_novatos_c: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('NOVATOS-C'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_e_debutantes: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('EFICIENCIA-DEBUTANTES'),
                            then: (schema) => schema.required('Campo Requerido'),
                            otherwise: (schema) => schema,
                        }),
                        valor_d_debutantes: Yup.number().when('tipo_patin', {
                            is: (value:any) => value && value.includes('EFICIENCIA-DEBUTANTES'),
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

                    {(formik.values.tipo_patin?.includes('RECREATIVO')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Recreativo" 
                                placeholder='Costo Entidad Recreativo'
                                name='valor_e_recreativo'
                                value={formik.values.valor_e_recreativo}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Recreativo" 
                                placeholder='Costo Deportista Recreativo'
                                name='valor_d_recreativo'
                                value={formik.values.valor_d_recreativo}
                            />
                        </Grid>
                    </>
                    }

                    {(formik.values.tipo_patin?.includes('DEPARTAMENTAL')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Departamental" 
                                placeholder='Costo Entidad Departamental'
                                name='valor_e_departamental'
                                value={formik.values.valor_e_departamental}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Departamental" 
                                placeholder='Costo Deportista Departamental'
                                name='valor_d_departamental'
                                value={formik.values.valor_d_departamental}
                            />
                        </Grid>
                    </>
                    }

                    {(formik.values.tipo_patin?.includes('NOVATOS-A')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Novatos-A" 
                                placeholder='Costo Entidad Novatos-A'
                                name='valor_e_novatos_a'
                                value={formik.values.valor_e_novatos_a}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Novatos-A" 
                                placeholder='Costo Deportista Novatos-A'
                                name='valor_d_novatos_a'
                                value={formik.values.valor_d_novatos_a}
                            />
                        </Grid>
                    </>
                    }

                    {(formik.values.tipo_patin?.includes('NOVATOS-B')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Novatos-B" 
                                placeholder='Costo Entidad Novatos-B'
                                name='valor_e_novatos_b'
                                value={formik.values.valor_e_novatos_b}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Novatos-B" 
                                placeholder='Costo Deportista Novatos-B'
                                name='valor_d_novatos_b'
                                value={formik.values.valor_d_novatos_b}
                            />
                        </Grid>
                    </>
                    }


                    {(formik.values.tipo_patin?.includes('NOVATOS-C')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Novatos-C" 
                                placeholder='Costo Entidad Novatos-C'
                                name='valor_e_novatos_c'
                                value={formik.values.valor_e_novatos_c}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Novatos-C" 
                                placeholder='Costo Deportista Novatos-C'
                                name='valor_d_novatos_c'
                                value={formik.values.valor_d_novatos_c}
                            />
                        </Grid>
                    </>
                    }


                    {(formik.values.tipo_patin?.includes('EFICIENCIA-DEBUTANTES')) &&
                    <>
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Entidad Eficiencia-Debutantes" 
                                placeholder='Costo Entidad Eficiencia-Debutantes'
                                name='valor_e_debutantes'
                                value={formik.values.valor_e_debutantes}
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                            <TextFormNumber
                                autoComplete='off'
                                fullWidth
                                label="Costo Deportista Eficiencia-Debutantes" 
                                placeholder='Costo Deportista Eficiencia-Debutantes'
                                name='valor_d_debutantes'
                                value={formik.values.valor_d_debutantes}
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
