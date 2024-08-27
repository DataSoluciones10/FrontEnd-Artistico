
import { useEffect, useRef } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Button, Grid } from '@mui/material';
import { SelectNormal, TextFormField } from '../../../components';
import { useFaltasStore } from '../../../../store';
import { useImagenes } from '../../../../hooks';

import Swal from 'sweetalert2';






export const FormCrearFaltas = () => {



    const formikRef = useRef<any>(null);
    const { activeFalta, startSavingFalta, clearActiveFalta } = useFaltasStore();
    const { toggleModalForm } = useImagenes();




    useEffect(() => {
        if (activeFalta) {
            formikRef.current.setValues({
                nombre: activeFalta.nombre || '', 
                descripcion: activeFalta.descripcion || '', 
                descontar: activeFalta.descontar || 0, 
                descalificacion: activeFalta.descalificacion || false,
            });
        }
    }, [activeFalta]);





    const handleCrearInfo = async(valor:any) => {
        const resp = await Swal.fire({
            title: `${(activeFalta) ? 'Actualizar': 'Crear'} Falta`,
            text: `¿Esta seguro de ${(activeFalta) ? 'actualizar': 'crear'} esta falta?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            await startSavingFalta({ ...valor, id:(activeFalta) ? activeFalta.id : null });
            toggleModalForm(false);
            clearActiveFalta();
        }
    }





    return (

        <Formik
            innerRef={formikRef}
            initialValues={{
                nombre: '', 
                descripcion: '', 
                descontar: '', 
                descalificacion: '',
            }}
            onSubmit={ (values) => {
                handleCrearInfo(values);
            }}
            validationSchema={
                Yup.object({
                    nombre: Yup.string()
                            .min(7, 'El nombre debe de ser de 7 caracteres o mas')
                            .required('Requerido'),
                    descripcion: Yup.string()
                            .required('Requerido'),
                    descontar: Yup.string()
                            .required('Requerido'),
                    descalificacion: Yup.boolean()
                            .required('Requerido'),
                })
            }
        >
            {(formik) => (
            <Form>
                <Grid container spacing={2} >
        
                    <Grid item xs={12}>
                        <TextFormField
                            label="Nombre de Falta" 
                            type="text" 
                            placeholder='Nombre de Falta' 
                            fullWidth
                            name="nombre"
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextFormField
                            label="Descripción" 
                            type="text" 
                            placeholder='Descripción' 
                            fullWidth
                            name="descripcion"
                            multiline
                            rows={3}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <SelectNormal
                            label="Descalifica" 
                            type="text" 
                            placeholder='Descalifica' 
                            fullWidth
                            name="descalificacion"
                            options={[{name:'Si', valor:true}, {name:'No', valor:false}]}
                            value={formik.values.descalificacion}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextFormField
                            label="Segundos a Descontar" 
                            type="number" 
                            placeholder='Segundos a Descontar' 
                            fullWidth
                            name="descontar"
                        />
                    </Grid>

                    <Grid container sx={{ my:4, display:'flex', justifyContent:'center' }}>
                        <Grid item xs={ 12 } sm={ 6 }>
                            <Button variant='contained' fullWidth type='submit'>
                                { (activeFalta && Object.keys(activeFalta).length > 1)
                                ? 'Actualizar Falta'
                                : 'Crear Falta'
                                }
                            </Button>
                        </Grid>
                    </Grid>

                </Grid>
            </Form>
            )}
        </Formik>


    )
}
