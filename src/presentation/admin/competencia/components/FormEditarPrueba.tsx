
import { useEffect, useRef, useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { InputCronometro, TextFormField } from '../../../components';
import { usePruebas } from '../../../../hooks';
import { iconos } from '../../../../data';

import Swal from 'sweetalert2';





export const FormEditarPrueba = () => {



    const formikRef = useRef<any>(null);
    const { activePrueba, startActualizarPrueba } = usePruebas();
    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        if (activePrueba) {
            formikRef.current.setValues({
                arbitro: activePrueba?.arbitro?.nombre || '',
                categoria: activePrueba.categoria || '',
                club_inscrito: activePrueba.club_inscrito.entidad.nombre || '',
                deportista: activePrueba.deportista.nombre || '',
                numero_competencia: activePrueba.numero_competencia.numero_competencia || '',
                patin: activePrueba.patin || '',
                prueba: activePrueba.prueba || '',
                rama: activePrueba.rama || '',
                tiempo: activePrueba.tiempo || '',
                tiempo_real: activePrueba.tiempo_real || '',
            });
        }
    }, [activePrueba]);




    const handleEditarInfo = async(value: any) => {
        const resp = await Swal.fire({
            title: `Actualizar Prueba`,
            text: `¿Esta seguro de actualizar esta prueba?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            setCargando(true);
            await startActualizarPrueba({tiempo: value.tiempo, tiempo_real: value.tiempo_real, id: activePrueba.id });
            setCargando(false);
        }
    }




    return (
        <Grid>
            <Formik
                innerRef={formikRef}
                initialValues={{
                    deportista: '',
                    arbitro: '',
                    categoria: '',
                    club_inscrito: '',
                    numero_competencia: '',
                    patin: '',
                    prueba: '',
                    rama: '',
                    tiempo: '',
                    tiempo_real: '',
                }}
                onSubmit={ ( values: any ) => {
                    handleEditarInfo(values);
                }}
                validationSchema={
                    Yup.object({
                        deportista: Yup.string()
                                .required('Campo Requerido'),
                        arbitro: Yup.string()
                                .required('Campo Requerido'),
                        categoria: Yup.string()
                                .required('Campo Requerido'),
                        club_inscrito: Yup.string()
                                .required('Campo Requerido'),
                        numero_competencia: Yup.string()
                                .required('Campo Requerido'),
                        patin: Yup.string()
                                .required('Campo Requerido'),
                        prueba: Yup.string()
                                .required('Campo Requerido'),
                        rama: Yup.string()
                                .required('Campo Requerido'),
                        tiempo: Yup.string()
                                .required('Campo Requerido'),
                        tiempo_real: Yup.string()
                                .required('Campo Requerido'),
                    })
                }
            >


            {(formik) => (
            <Form>
                <Grid container spacing={2}>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Deportista" 
                            type="text" 
                            placeholder='Deportista' 
                            fullWidth
                            name="deportista"
                            disabled={true}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Arbitro" 
                            type="text" 
                            placeholder='Arbitro' 
                            fullWidth
                            name="arbitro"
                            disabled={true}
                        />
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Club" 
                            type="text" 
                            placeholder='Club' 
                            fullWidth
                            name="club_inscrito"
                            disabled={true}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Categoria" 
                            type="text" 
                            placeholder='Categoria' 
                            fullWidth
                            name="categoria"
                            disabled={true}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Numero de Competencia" 
                            type="text" 
                            placeholder='Numero de Competencia' 
                            fullWidth
                            name="numero_competencia"
                            disabled={true}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Tipo Patin" 
                            type="text" 
                            placeholder='Tipo Patin' 
                            fullWidth
                            name="patin"
                            disabled={true}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Prueba" 
                            type="text" 
                            placeholder='Prueba' 
                            fullWidth
                            name="prueba"
                            disabled={true}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            label="Rama" 
                            type="text" 
                            placeholder='Rama' 
                            fullWidth
                            name="rama"
                            disabled={true}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputCronometro
                            size='small'
                            name="tiempo"
                            label="Tiempo"
                            value={ formik.values.tiempo }
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputCronometro
                            size='small'
                            name="tiempo_real"
                            label="Tiempo Real"
                            value={ formik.values.tiempo_real }
                        />
                    </Grid>


                    <Grid item xs={12} sx={{my:3, display:'flex', justifyContent:'center'}}>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                Editar Prueba
                            </Button>
                        :   <LoadingButton loading loadingPosition="start" startIcon={iconos['save']} variant="contained">
                                Loading...
                            </LoadingButton>
                        }
                    </Grid>
                </Grid>
            </Form>
            )}
            </Formik>
        </Grid>
    )
}
