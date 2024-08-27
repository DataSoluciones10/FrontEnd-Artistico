
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { AutocompleteNombre, AutocompleteRegionCity, AvatarScreen, SelectSencillo, TextFormField } from '../../../components';
import { Club, Region } from '../../../../interfaces';
import { entidades, iconos } from '../../../../data';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { SubirDocumentosClub } from './SubirDocumentosClub';








export const FormEditarClub = ({ bloqueo=false, update=false, datos=null, funcion }: any) => {


 
    const { imagen, funcionImagen } = useImagenes();
    const { startLoadingCitys, citys, listadoRegiones, regiones } = useSistema();
    const { profesores, adminAndProfesores } = useUsuarios();
    const { activeClub } = useClubes();

    const [cargando, setCargando] = useState(false);


    
    useEffect(() => {
        listadoRegiones();
        return () => funcionImagen(undefined);
    }, [])



    useEffect(() => {
        adminAndProfesores();
    }, [])



    const handleUpdateInfo = async(value: Club, resetForm:any) => {
        setCargando(true);
        const resp = await funcion({...value, img: imagen});
        setCargando(false);
        if(resp) {
            resetForm();
            funcionImagen(undefined);
        }
    }
    



    return (

        <Formik
            initialValues={datos}
            onSubmit={ ( values: Club, { resetForm } ) => {
                handleUpdateInfo(values, resetForm);
            }}
            validationSchema={
                Yup.object({
                    nombre: Yup.string()
                            .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                            .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                            .required('Campo Requerido'),
                    delegado: Yup.string()
                            .required('Campo Requerido'),
                    nit: Yup.string()
                            .required('Campo Requerido'),
                    entidad: Yup.string()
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
            <Grid container spacing={2} sx={{display:'flex', alignItems:'center'}}>

                <AvatarScreen carpeta="clubes" bloqueo={bloqueo} contraste={bloqueo} />

                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={bloqueo}
                        label="Nombre de la Entidad" 
                        type="text" 
                        placeholder='Nombre de la Entidad' 
                        fullWidth
                        name="nombre"
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={bloqueo}
                        label="Nit" 
                        type="text" 
                        placeholder='Nit' 
                        fullWidth
                        name="nit"
                    />
                </Grid>
                
                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={bloqueo}
                        label="Correo Electronico" 
                        type="email" 
                        placeholder='Correo Electronico' 
                        fullWidth
                        name="correo"
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <AutocompleteNombre
                        bloqueo={bloqueo}
                        label="Delegado" 
                        placeholder='Delegado' 
                        fullWidth
                        name="delegado"
                        options={profesores}
                        value={formik.values.delegado}
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <AutocompleteRegionCity
                        bloqueo={bloqueo}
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
                        bloqueo={bloqueo}
                        label="Ciudad" 
                        placeholder='Ciudad' 
                        fullWidth
                        name="ciudad"
                        options={citys}
                        value={formik.values.ciudad}
                    />
                </Grid>

                
                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={bloqueo}
                        label="Telefono" 
                        type="number" 
                        placeholder='Telefono' 
                        fullWidth
                        name="movil"
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <SelectSencillo
                        label="Entidad" 
                        type="text" 
                        placeholder='Entidad' 
                        fullWidth
                        name="entidad"
                        options={entidades}
                    />
                </Grid>

                <Grid item xs={12} sm={8} sx={{display:'flex', justifyContent:'center', alignItems:'center', mt:2}}>
                    <TextFormField
                        disabled={bloqueo}
                        label="Descripción" 
                        type="text" 
                        placeholder='Descripción' 
                        fullWidth
                        name="descripcion"
                        multiline
                        rows={3}
                    />
                </Grid>

                {(update) &&
                    <SubirDocumentosClub activeClub={activeClub} />
                }
                
            </Grid>

            <Grid container sx={{my:4, display:'flex', justifyContent:'start'}}>
                <Grid item xs={6} sm={4}>
                    {(!cargando) 
                    ?   <Button type="submit" variant="contained" fullWidth startIcon={ iconos['save']}>
                            { (update) ? 'Editar' : 'Crear'}
                        </Button>
                    :   <LoadingButton loading loadingPosition="start"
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
