
import { useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid, TextField } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { AutocompleteSimple, DateFormScreen, TextFormNumber } from '../../../components';
import { bancos, iconos } from '../../../../data';
import { useImagenes, useListadoFactura, useUsuarios } from '../../../../hooks';






export const FormularioAbonosFactura = () => {



    const { usuario } = useUsuarios();
    const { toggleModalForm } = useImagenes();
    const { mutationFactura } = useListadoFactura({estado: (usuario) ? usuario.estado_cobrar : null});

    const [cargando, setCargando] = useState(false);





    const handleCrearInfo = async(value: any, resetForm: any) => {
        setCargando(true);        
        mutationFactura.mutate({ ...value, user: usuario.deportista._id || usuario.deportista.id });
        setCargando(false); 

        resetForm();
        toggleModalForm(false);
    }




    return (
        <Formik
            initialValues={{
                nombre: (usuario) ? usuario.deportista.nombre : '',
                mes: (usuario) ? usuario.mes_pago : '',
                medio_pago: '',
                valor: '',
                fecha_pago: '',
            }}
            onSubmit={ ( values: any, { resetForm } ) => {
                handleCrearInfo(values, resetForm);
            }}
            validationSchema={
                Yup.object({
                    medio_pago: Yup.string()
                        .required('Campo Requerido'),
                    mes: Yup.string()
                        .required('Campo Requerido'),
                    valor: Yup.string()
                        .required('Campo Requerido'),
                    fecha_pago: Yup.string()
                        .required('Campo Requerido'),
                })
            }
        >
        { (formik) => (
        <Form>
            <Grid container spacing={2} >

                <Grid item xs={12}>
                    <TextField
                        disabled={true}
                        label="Deportista" 
                        type="text" 
                        placeholder='Deportista' 
                        fullWidth
                        name="deportista"
                        value={formik.values.nombre}
                    />
                </Grid>

                {(!usuario) &&
                <Grid item xs={12}>
                    <TextField
                        disabled={true}
                        label='Mes de Pago' 
                        type="text" 
                        placeholder='Mes de Pago'  
                        fullWidth
                        name="mes"
                        value={formik.values.mes}
                    />
                </Grid>
                }

                <Grid item xs={12} sm={12}>
                    <DateFormScreen
                        label="Fecha de Pago" 
                        placeholder='Fecha de Pago' 
                        name="fecha_pago"
                        value={formik.values.fecha_pago}
                    />
                </Grid>

                <Grid item xs={12} sm={12}>
                    <AutocompleteSimple
                        label='Medio de Pago'
                        fullWidth
                        options={bancos}
                        placeholder='Medio'
                        name='medio_pago'
                        value={formik.values.medio_pago}
                    />
                </Grid>

                <Grid item xs={12} sm={12}>
                    <TextFormNumber
                        autoComplete='off'
                        fullWidth
                        placeholder='Valor'
                        name='valor'
                    />
                </Grid>

                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={ 6 } sm={ 3 }>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                {false ? 'Editar' : 'Crear'}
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
