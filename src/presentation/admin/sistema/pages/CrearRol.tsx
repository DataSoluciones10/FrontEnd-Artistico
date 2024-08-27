
import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { DisenioPaginas } from "../../../layouts";
import { TextFormField } from '../../../components';

import { Roles } from '../../../../interfaces';
import { iconos } from '../../../../data';
import { useSistema } from '../../../../hooks';







export const CrearRol = () => {


    const { crearRol } = useSistema();


    const handleCrearInfo = async(value: Roles, resetForm: any) => {
        const resp = await crearRol(value);
        if(resp) {
            resetForm();
        }
    }

    

    return (

        <DisenioPaginas titulo="Crear Rol" url="rol/list" add={false} subtitulo="Información de Rol">

            <Formik
                initialValues={{
                    nombre: '',
                    name: '',
                }}
                onSubmit={ ( values: Roles, { resetForm } ) => {
                    handleCrearInfo(values, resetForm);
                }}
                validationSchema={
                    Yup.object({
                        nombre: Yup.string()
                                .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                                .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                                .required('Campo Requerido'),
                        name: Yup.string()
                                .required('Campo Requerido'),
                    })
                }
            >
            { () => (

                <Form>
                <Grid container spacing={2} >

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Nombre del Rol" 
                            type="text" 
                            placeholder='Nombre del Rol' 
                            fullWidth
                            name="nombre"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            label="Full Rol" 
                            type="text" 
                            placeholder='Full Rol' 
                            fullWidth
                            name="name"
                        />
                    </Grid>
                    
                    <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                        <Grid item xs={ 6 } sm={ 3 }>
                            <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                Crear
                            </Button>
                        </Grid>
                    </Grid>

                </Grid>
                </Form>
            )}
            </Formik>

        </DisenioPaginas>

    )
}
