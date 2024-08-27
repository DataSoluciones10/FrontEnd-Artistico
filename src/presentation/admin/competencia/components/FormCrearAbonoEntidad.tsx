
import { useParams } from 'react-router-dom';

import { Form, Formik } from 'formik';
import * as Yup from 'yup';

import {Button, Grid } from '@mui/material';
import { bancos } from '../../../../data';
import { AutocompleteSimple, ImagenDoc, TextFormField, TextFormNumber } from '../../../components';
import { useComponeteTemporadas, useImagenes } from '../../../../hooks';

import Swal from 'sweetalert2';





export const FormCrearAbonoEntidad = () => {


    const { insclub, categoria } = useParams();
    const { imagen, funcionImagen, toggleModalForm } = useImagenes();
    const { crearAbonoEntidad } = useComponeteTemporadas();



    const handleCrearInfo = async(value: any, resetForm:any) => {
        const resp = await Swal.fire({
            title: 'Crear Abono',
            text: '¿Esta Seguro De Crear Este Abono.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await crearAbonoEntidad({...value, id: insclub, img: imagen, categoria });
            if( resp ){
                toggleModalForm(false);
                resetForm();
                funcionImagen(undefined);
            }
        }
    }





    return (
        
        <Formik
            initialValues={{
                medio: '',
                valor: '',
                observacion: '',
            }}
            onSubmit={ (values, { resetForm }) => {
                handleCrearInfo(values, resetForm)
            }}
            validationSchema={
                Yup.object({
                    medio: Yup.string()
                            .required('Campo Requerido'),
                    valor: Yup.string()
                            .required('Campo Requerido'),
                    observacion: Yup.string()
                            .required('Campo Requerido'),
                })
            }
        >
            {(formik) => (

            <Form>
            <Grid container spacing={2} >

                <ImagenDoc carpeta='abono_entidad' />


                <Grid item xs={12} sm={12}>
                    <AutocompleteSimple
                        label='Medio de Pago'
                        fullWidth
                        options={bancos}
                        placeholder='Medio'
                        name='medio'
                        value={formik.values.medio}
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

                <Grid item xs={12} >
                    <TextFormField
                        label="Observación" 
                        type="text" 
                        multiline
                        rows={2}
                        placeholder='Observación' 
                        fullWidth
                        name="observacion"
                    />
                </Grid>


                
                <Grid container sx={{ my:4, display:'flex', justifyContent:'center' }}>
                    <Grid item xs={ 12 } sm={ 6 }>
                        <Button type='submit' variant='contained' fullWidth>
                            Crear Abono
                        </Button>
                    </Grid>
                </Grid>


            </Grid>
            </Form>
        )}
        </Formik>


    )
    
}
