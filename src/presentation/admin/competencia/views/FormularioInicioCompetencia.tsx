
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { LoadingButton } from '@mui/lab';
import { Box, Button, Grid } from '@mui/material';
import { AutocompleteSimple,  SelectNormal,  SelectSencillo, TextFormField } from '../../../components';
import { iconos, ramaData, tipoPrueba } from '../../../../data';
import { useComponeteTemporadas } from '../../../../hooks';
import { categoriasXTipoCompetencia } from '../../../../helpers';






export const FormularioInicioCompetencia = () => {


    const { id } = useParams();
    const { categoriaTem, activarPrueba } = useComponeteTemporadas();
    const [cargando, setCargando] = useState(false)
    
    

    const handleCambioDatos = async(values:any) => {
        setCargando(true);
        await activarPrueba({...values, id})
        setCargando(false);
    }

    


    return (

        <Box sx={{width:'100%'}}>
            <Formik 
                initialValues={{
                    rama: (categoriaTem) ? categoriaTem.rama_activa : '',
                    categoria: (categoriaTem) ? categoriaTem.categoria_activa : '',
                    prueba: (categoriaTem) ? categoriaTem.prueba_activa : '',
                    metros: (categoriaTem && categoriaTem.metros_activa) ? categoriaTem.metros_activa : '',
                    clasificatoria: (categoriaTem) ? categoriaTem.clasificatoria : false,
                }}
                onSubmit={ ( values: any ) => {
                    handleCambioDatos(values);
                }}
                validationSchema={
                    Yup.object({
                        rama: Yup.string()
                                .required('Campo Requerido'),
                        categoria: Yup.string()
                                .required('Campo Requerido'),
                        prueba: Yup.string()
                                .required('Campo Requerido'),
                        metros: Yup.string()
                                .required('Campo Requerido'),
                        clasificatoria: Yup.string()
                                .required('Campo Requerido'),
                    })
                }
            >
            { (formik) => (
                <Form>
                    <Grid container spacing={2} >

                        <Grid item xs={12}>
                            <SelectNormal
                                size='small'
                                label="Clasificatoria" 
                                type="text" 
                                placeholder='Clasificatoria' 
                                fullWidth
                                name="clasificatoria"
                                options={[{name: 'Si Generar', valor: true}, {name: 'No Generar', valor: false}]}
                                value={formik.values.clasificatoria}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <AutocompleteSimple
                                size='small'
                                label="Rama" 
                                placeholder="Rama"
                                fullWidth
                                name="rama"
                                options={ramaData}
                                value={formik.values.rama}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <SelectSencillo
                                size='small'
                                label="Categoria" 
                                type="text" 
                                placeholder='Categoria' 
                                fullWidth
                                name="categoria"
                                options={categoriasXTipoCompetencia(categoriaTem?.competencia, categoriaTem?.titulo)}
                                value={formik.values.categoria || ''}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <AutocompleteSimple
                                size='small'
                                label="Tipo Prueba" 
                                placeholder='Tipo Prueba' 
                                fullWidth
                                name="prueba"
                                options={tipoPrueba}
                                value={formik.values.prueba}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Metros a Correr" 
                                type="number" 
                                placeholder='Metros a Correr' 
                                fullWidth
                                name="metros"
                                size='small'
                            />
                        </Grid>
                    </Grid>

                    <Grid container sx={{ my:3, display:'flex', justifyContent:'start' }}>
                        <Grid item xs={12} sm={6}>
                            {(!cargando) 
                            ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                    Generar Datos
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
        </Box>
    )
}
