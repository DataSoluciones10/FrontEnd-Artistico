
import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { AutocompleteSimple, SelectSencillo } from '../../../components';
import { iconos, ramaData, tipoPatin, tipoReportes } from '../../../../data';
import { useCompetencias, usePruebas } from '../../../../hooks';
import { categoriasXTipoCompetencia } from '../../../../helpers';




interface Props {
    cargando: boolean;
    deportistas: any[],
    entidades: any[],
    funcion: (values: any) => Promise<void>
    funcionDeportista: (values: any) => Promise<void>
    funcionEntidad: (values: any) => Promise<void>
}




export const FormFiltroGeneralCompetencia = ({ cargando, funcion, funcionDeportista, funcionEntidad, deportistas, entidades }:Props) => {


    const { competencia } = useCompetencias();
    const { clearActiveListPruebas } = usePruebas();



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
                tipoPatin: '',
                rama: '',
                categoria: '',
            }}
            onSubmit={ ( values: any ) => {
                handleFiltrosPruebas(values);
            }}
            validationSchema={
                Yup.object({
                    tipoReporte: Yup.string()
                            .required('Campo Requerido'),

                    tipoPatin: Yup.string()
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
                })
            }
        >
        { (formik) => (
            <Form>
                <Grid container spacing={2}>

                    <Grid item xs={6}>
                        <AutocompleteSimple
                            label="Tipo Reporte" 
                            placeholder="Tipo Reporte"
                            size="small"
                            fullWidth
                            name="tipoReporte"
                            options={tipoReportes}
                            value={formik.values.tipoReporte}
                            handleFunction={ handleCambioTipoReporte }
                        />
                    </Grid>

                    <Grid item xs={6}>
                        <AutocompleteSimple
                            size="small"
                            label="Tipo de Patin" 
                            placeholder='Tipo de Patin' 
                            fullWidth
                            name="tipoPatin"
                            options={tipoPatin}
                            value={formik.values.tipoPatin}
                        />
                    </Grid>

                    {(formik.values.tipoReporte === 'DEPORTISTAS') && 
                    <>
                        <Grid item xs={6}>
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

                        {(formik.values.tipoPatin) &&
                        <Grid item xs={6}>
                            <SelectSencillo
                                label="Categoria" 
                                type="text" 
                                placeholder='Categoria' 
                                fullWidth
                                size="small"
                                name="categoria"
                                options={categoriasXTipoCompetencia(competencia, formik.values.tipoPatin)}
                            />
                        </Grid>
                        }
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
