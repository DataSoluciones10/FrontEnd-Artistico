
import { useEffect, useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { AutocompleteNombre,  TextFormField, TextFormNumber } from '../../../components';
import { iconos } from '../../../../data';
import { useClubes } from '../../../../hooks';





export const FormularioConfiguracionClub = ({ funcion, datos, update=false, sm=6 }:any) => {


    const { clubes, startClubPorDirector } = useClubes();
    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        startClubPorDirector();
    }, [])




    const handleCrearInfo = async(value: any, resetForm: any) => {
        setCargando(true);
        const resp = await funcion(value)
        setCargando(false);
        if(resp) {
            resetForm();
        }
    }



    return (
            
        <Formik
            initialValues={datos}
            onSubmit={ ( values: any, { resetForm } ) => {
                handleCrearInfo(values, resetForm);
            }}
            validationSchema={
                Yup.object({
                    club: Yup.string()
                        .required('Campo Requerido'),
                    corte_pago: Yup.string()
                        .required('Campo Requerido'),
                    valor_pago: Yup.string()
                        .required('Campo Requerido'),
                })
            }
        >
        { (formik) => (
        <Form>
            <Grid container spacing={2} >

                <Grid item xs={12} sm={sm}>
                    <AutocompleteNombre
                        label="Club" 
                        placeholder='Club' 
                        fullWidth
                        name="club"
                        options={clubes}
                        value={formik.values.club}
                    />
                </Grid>

                <Grid item xs={12} sm={sm}>
                    <TextFormField
                        label="Dia Corte Pago" 
                        type="number" 
                        placeholder='Dia Corte Pago' 
                        fullWidth
                        name="corte_pago"
                    />
                </Grid>

                <Grid item xs={12} sm={sm}>
                    <TextFormNumber
                        label="Valor de Pago" 
                        autoComplete='off'
                        placeholder='Valor de Pago' 
                        fullWidth
                        name="valor_pago"
                    />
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
