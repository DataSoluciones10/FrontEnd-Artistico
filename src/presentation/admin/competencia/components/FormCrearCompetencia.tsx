
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Competencia, Region } from '../../../../interfaces';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { AutocompleteNombre, AutocompleteRegionCity, AvatarScreen, SelectNormal, SelectSencillo, TextFormField } from '../../../components';
import { useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { iconos, tiposCompetencia } from '../../../../data';




export const FormCrearCompetencia = ({ funcion, datos, update=false }:any) => {


    const { startLoadingCitys, citys, regiones } = useSistema();
    const { clearListUser, startListUserTipo, usuarios } = useUsuarios();
    const { funcionImagen } = useImagenes();

    const [cargando, setCargando] = useState(false);


    
    useEffect(() => {
        startListUserTipo('COMPETENCIA_ROL');
        return () => { clearListUser() }
    }, [])



    const handleCrearInfo = async(value: Competencia, resetForm: any) => {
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
            initialValues={ datos }
            onSubmit={ ( values: Competencia, { resetForm } ) => {
                handleCrearInfo(values, resetForm);
            }}
            validationSchema={
                Yup.object({
                    nombre: Yup.string()
                            .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                            .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                            .required('Campo Requerido'),
                    nit: Yup.string()
                            .required('Campo Requerido'),
                    representante: Yup.string()
                            .required('Campo Requerido'),
                    tipo_competencia: Yup.string()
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
            {(formik) => (
            <Form>
                <Grid container spacing={2} >

                    {/* Componente de Cargar Imagen */}
                    <AvatarScreen carpeta="competencias"/>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Nombre de Competencia" 
                            type="text" 
                            placeholder='Nombre de Competencia' 
                            fullWidth
                            name="nombre"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Nit" 
                            type="number" 
                            placeholder='Nit' 
                            fullWidth
                            name="nit"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <AutocompleteNombre
                            label="Representante" 
                            placeholder='Representante' 
                            fullWidth
                            name="representante"
                            options={usuarios}
                            value={formik.values.representante}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Telefono" 
                            type="text" 
                            placeholder='Telefono' 
                            fullWidth
                            name="movil"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <SelectSencillo
                            label="Tipo de Competencia" 
                            type="text" 
                            placeholder='Tipo de Competencia' 
                            fullWidth
                            name="tipo_competencia"
                            options={tiposCompetencia}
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

                    {(update) &&
                    <Grid item xs={12} sm={6}>
                        <SelectNormal
                            label="Estado" 
                            type="text" 
                            placeholder='Estado' 
                            fullWidth
                            name="estado"
                            options={[
                                {name:'Activo', valor:true}, 
                                {name:'Inactivo', valor:false}
                            ]}
                        />
                    </Grid>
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
    )


    
}
