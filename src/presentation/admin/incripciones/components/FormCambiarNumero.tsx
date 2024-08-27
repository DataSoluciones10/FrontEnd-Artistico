
import { Form, Formik } from 'formik';
import * as Yup from 'yup';

import {Button, Grid } from '@mui/material';
import { TextFormField } from '../../../components';
import { useComponeteTemporadas, useImagenes } from '../../../../hooks';
import { renovarNuevoNumeroCompetencia } from '../../../../helpers';

import Swal from 'sweetalert2';





export const FormCambiarNumero = ({ sport, setSport }:any) => {


    const { toggleModalForm } = useImagenes();
    const { cambiarNumeroDeportista, activeNumero, clearActiveNumero } = useComponeteTemporadas();



    const handleCambiarNumero = async(value: any) => {
        const resp = await Swal.fire({
            title: 'Cambio de numero',
            text: '¿Esta seguro de cambiar el numero al deportista.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await cambiarNumeroDeportista({ ...activeNumero, newNumero: value.numero });
            if( resp ){
                const resultado = renovarNuevoNumeroCompetencia(sport, resp)
                clearActiveNumero();
                setSport(resultado);
                toggleModalForm(false);
            }
        }
    }





    return (
        
        <Formik
            initialValues={{
                numero: activeNumero.numero_competencia || '',
                nombre: activeNumero.deportista.nombre || '', 
                categoria: activeNumero.categoria || '', 
                rama: activeNumero.rama || '', 
                patin: activeNumero.patin || '', 
                
            }}
            onSubmit={ (values) => {
                handleCambiarNumero(values)
            }}
            validationSchema={
                Yup.object({
                    numero: Yup.string()
                            .required('Campo Requerido'),
                })
            }
        >
            {() => (

        <Form>
            <Grid container spacing={2} >

                <Grid item xs={12} >
                    <TextFormField
                        label="Nuevo numero" 
                        type="text" 
                        placeholder='Nuevo numero' 
                        fullWidth
                        name="numero"
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={true}
                        label="Nombre Deportista" 
                        type="text" 
                        placeholder='Nombre Deportista' 
                        fullWidth
                        name="nombre"
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={true}
                        label="Categoria" 
                        type="text" 
                        placeholder='Categoria' 
                        fullWidth
                        name="categoria"
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={true}
                        label="Rama" 
                        type="text" 
                        placeholder='Rama' 
                        fullWidth
                        name="rama"
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextFormField
                        disabled={true}
                        label="Tipo Patin" 
                        type="text" 
                        placeholder='Tipo Patin' 
                        fullWidth
                        name="patin"
                    />
                </Grid>

                
                <Grid container sx={{ my:4, display:'flex', justifyContent:'center' }}>
                    <Grid item xs={ 12 } sm={ 6 }>
                        <Button type='submit' variant='contained' fullWidth>
                            Cambiar Numero
                        </Button>
                    </Grid>
                </Grid>


            </Grid>
        </Form>
        )}
        </Formik>


    )
    
}
