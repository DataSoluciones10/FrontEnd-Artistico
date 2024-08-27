
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { AutocompleteSimple, SelectSencillo } from '../../../components';
import { iconos, ramaData, tipoPrueba, tipoReportes } from '../../../../data';
import { useComponeteTemporadas, usePruebas } from '../../../../hooks';
import { categoriasXTipoCompetencia } from '../../../../helpers';




interface Props {
    cargando: boolean;
    funcion: (values: any) => Promise<void>
    funcionDeportista: (values: any) => Promise<void>
    deportistas?: any[],
    entidades?: any[],
    funcionEntidad?: any;
    clasificatoria?: boolean;
}




export const FormFiltroPruebas = ({ cargando, funcion, funcionDeportista, funcionEntidad=null, 
                                    deportistas=[], entidades=[], clasificatoria=false }:Props) => {


                                        
    const { id } = useParams();
    const { clearActiveListPruebas } = usePruebas();
    const { categoriaTem, categoriTemporadaXId, activeClearCategoria } = useComponeteTemporadas();



    useEffect(() => {
        if( id ){ categoriTemporadaXId(id) }
        return () => activeClearCategoria();
    }, [id]);



    const handleFiltrosPruebas = async(value:any) => {
        funcion(value);
    }


    const handleCambioTipoReporte = async(value:any) => {
        clearActiveListPruebas(value);
    }



    return (
        <Formik
            initialValues={{
                tipoReporte: '',
                rama: '',
                categoria: '',
                prueba: '',
            }}
            onSubmit={ ( values: any ) => {
                handleFiltrosPruebas(values);
            }}
            validationSchema={
                Yup.object({
                    tipoReporte: Yup.string()
                            .required('Campo Requerido'),

                    rama: Yup.string().when('tipoReporte', {
                        is: (value:string) => value === 'DEPORTISTAS',
                        then: (schema) => schema.required('Campo Requerido'),
                        otherwise: (schema) => schema,
                    }),

                    categoria: Yup.string().when('tipoReporte', {
                        is: (value:string) => value === 'DEPORTISTAS',
                        then: (schema) => schema.required('Campo Requerido'),
                        otherwise: (schema) => schema,
                    }),

                    prueba: Yup.string().when('tipoReporte', {
                        is: (value:string) => value === 'DEPORTISTAS',
                        then: (schema) => schema.required('Campo Requerido'),
                        otherwise: (schema) => schema,
                    }),
                })
            }
        >
        { (formik) => (
            <Form>
                <Grid container spacing={2}>

                    <Grid item xs={12}>
                        <AutocompleteSimple
                            label="Tipo Reporte" 
                            placeholder="Tipo Reporte"
                            size="small"
                            fullWidth
                            name="tipoReporte"
                            options={(funcionEntidad) ? tipoReportes : ['DEPORTISTAS']}
                            value={formik.values.tipoReporte}
                            handleFunction={ handleCambioTipoReporte }
                        />
                    </Grid>

                    {(formik.values.tipoReporte === 'DEPORTISTAS') && 
                    <>
                        <Grid item xs={12} sm={6} md={4}>
                            <AutocompleteSimple
                                label="Rama" 
                                placeholder="Rama"
                                fullWidth
                                size="small"
                                name="rama"
                                options={ramaData}
                                value={formik.values.rama}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6} md={4}>
                            <SelectSencillo
                                label="Categoria" 
                                type="text" 
                                placeholder='Categoria' 
                                fullWidth
                                size="small"
                                name="categoria"
                                options={categoriasXTipoCompetencia(categoriaTem?.competencia, categoriaTem?.titulo)}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6} md={4}>
                            <AutocompleteSimple
                                label="Tipo Prueba" 
                                placeholder='Tipo Prueba' 
                                fullWidth
                                size="small"
                                name="prueba"
                                options={tipoPrueba}
                                value={formik.values.prueba}
                            />
                        </Grid>
                    </>
                    }
                </Grid>

                <Grid container sx={{mb:4, mt:3, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <Grid item xs={6}>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" startIcon={ iconos['consultar']}>
                                Consultar
                            </Button>
                        :   <LoadingButton loading loadingPosition="start" startIcon={iconos['save']} variant="contained">
                                Loading...
                            </LoadingButton>
                        } 
                    </Grid>

                    {/* Descargar Informe de Clasificatorias */}
                    {(clasificatoria) &&
                    <Grid item xs={6} sx={{textAlign:'right'}}>
                        <Button variant="contained"  startIcon={ iconos['pdf']} onClick={ () => funcionDeportista(formik.values) }>
                            Pdf Clasificatorias 
                        </Button>
                    </Grid>
                    }

                    {/* Descargar Informe de Pruebas Deportistas o Entidades */}
                    {(deportistas.length > 0 || entidades.length > 0) &&
                        <>{(formik.values.tipoReporte === 'DEPORTISTAS')
                        ?   <Grid item xs={6} sx={{textAlign:'right'}}>
                                <Button variant="contained"  startIcon={ iconos['pdf']} onClick={ () => funcionDeportista(formik.values) }>
                                    Pdf Deportistas 
                                </Button>
                            </Grid>

                        :   <Grid item xs={6} sx={{textAlign:'right'}}>
                                <Button variant="contained"  startIcon={ iconos['pdf']} onClick={ () => funcionEntidad(formik.values) }>
                                    Pdf Entidad
                                </Button>
                            </Grid>
                        }
                        </>
                    }
                </Grid>

            </Form>
            )}
        </Formik>
    )

}
