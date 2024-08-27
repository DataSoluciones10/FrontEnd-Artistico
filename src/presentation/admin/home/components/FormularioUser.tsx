
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { AutocompleteRegionCity, AvatarScreen, SelectSencillo, TextFormField } from '../../../components';
import { usePerfilUsuario, useSistema } from '../../../../hooks';
import { Region, Usuario } from '../../../../interfaces';
import { documentoMayor, iconos } from '../../../../data';



export const FormularioUser = ({ datos, update }:any) => {


    const { handleUpdateInfo } = usePerfilUsuario();
    const { startLoadingCitys, citys, regiones, listadoRegiones } = useSistema();
    const [cargando, setCargando] = useState(false);


    useEffect(() => {
        listadoRegiones();
    }, [])


    const handleCrearInfo = async(value: Usuario) => {
        setCargando(true);
        await handleUpdateInfo(value);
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
                    nombre: Yup.string()
                            .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                            .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                            .required('Campo Requerido'),
                    tipo_documento: Yup.string()
                            .required('Campo Requerido'),
                    cedula: Yup.string()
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
                    <AvatarScreen carpeta="usuarios"/>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Nombre Completo" 
                            type="text" 
                            placeholder='Nombre Completo' 
                            fullWidth
                            name="nombre"
                            size='small'
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <SelectSencillo
                            label="Tipo de Documento" 
                            type="text" 
                            placeholder='Tipo de Documento' 
                            fullWidth
                            name="tipo_documento"
                            size='small'
                            options={documentoMayor}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Cedula" 
                            type="number" 
                            placeholder='Cedula' 
                            fullWidth
                            name="cedula"
                            size='small'
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Telefono" 
                            type="number" 
                            placeholder='Telefono' 
                            fullWidth
                            name="movil"
                            size='small'
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <AutocompleteRegionCity
                            label="Departamento" 
                            placeholder='Departamento' 
                            fullWidth
                            name="departamento"
                            size='small'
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
                            size='small'
                            options={citys}
                            value={formik.values.ciudad}
                        />
                    </Grid>

                </Grid>

                <Grid container sx={{mt:3, mb:5, display:'flex', justifyContent:'center' }}>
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
