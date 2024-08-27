
import { useEffect, useState } from "react";

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from "@mui/material"
import { LoadingButton } from "@mui/lab";
import { DisenioPaginas } from "../../../layouts"
import { useCompetencias, useUsuarios } from "../../../../hooks"
import { AlertaInformativa, AutocompleteNombre, AutocompleteSimple, CargandoMedio } from "../../../components";
import { TablaDeArbitros } from "../components";
import { iconos, tipoPatin } from "../../../../data";





export const MisArbitros = () => {

    const { arbitros, isLoadingArbitro, listadoArbitros, updateArrayArbitros } = useUsuarios();
    const { competencias, listadoCompetencias } = useCompetencias();

    const [cargando, setCargando] = useState(false);
    const [data, setData] = useState([]);



    useEffect(() => {
        listadoArbitros();
    }, [])



    useEffect(() => {
        listadoCompetencias();
    }, [])



    const handleAsignarArbitro = async(values:any, resetForm:any) => {
        setCargando(true);
        const resp = await updateArrayArbitros(values);
        setCargando(false);

        if( resp ) {
            resetForm();
            setData([]);
        }
    }




    if(isLoadingArbitro) {
        return (
            <DisenioPaginas titulo="Listado Arbitros" url="arbitros/create" add={true}>
                <CargandoMedio titulo="Cargando Mis Arbitros..." />
            </DisenioPaginas>
        )
    }



    return (

        <DisenioPaginas titulo="Listado Arbitros" url="arbitros/create" add={true}>
            {(arbitros.length > 0)
            ?   <Formik
                    initialValues={{
                        competencia: '',
                        patin: '',
                        arbitros: [],
                    }}
                    onSubmit={ ( values: any, { resetForm } ) => {
                        handleAsignarArbitro(values, resetForm);
                    }}
                    validationSchema={
                        Yup.object({
                            arbitros: Yup.array()
                                    .min(1, 'Debe seleccionar por lo menos un arbitro')
                                    .required('Campo Requerido'),
                            patin: Yup.string()
                                    .required('Campo Requerido'),
                            competencia: Yup.string()
                                    .required('Campo Requerido'),
                        })
                    }
                >
                    { (formik) => (
                    <Form>
                        {(data.length > 0) &&
                        <Grid container spacing={2} >
                            <Grid item xs={12} md={6}>
                                <AutocompleteNombre
                                    size="small"
                                    label="Seleccione Competencia" 
                                    placeholder='Seleccione Competencia' 
                                    fullWidth
                                    name="competencia"
                                    options={competencias}
                                    value={formik.values.competencia}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <AutocompleteSimple
                                    size="small"
                                    label="Tipo de Patin" 
                                    placeholder='Tipo de Patin' 
                                    fullWidth
                                    name="patin"
                                    options={tipoPatin}
                                    value={formik.values.patin}
                                />
                            </Grid>
                        </Grid>
                        }


                        {/* Tabla de Deportistas a Inscribir */}
                        <TablaDeArbitros selected={data} setSelected={setData} formikProps={formik} />


                        {(data.length > 0) &&
                        <Grid container sx={{ my:4, display:'flex', justifyContent:'start' }}>
                            <Grid item xs={12} sm={7}>
                                {(!cargando) ? (
                                    <Button type="submit" variant="contained" startIcon={iconos['save']}>
                                        Asignar Arbitros
                                    </Button>
                                ) : (
                                    <LoadingButton loading loadingPosition="start"
                                        startIcon={iconos['save']} variant="contained"
                                    >
                                        Loading...
                                    </LoadingButton>
                                )}
                            </Grid>
                        </Grid>
                        }

                    </Form>
                    )}
                </Formik>

            :   <AlertaInformativa titulo="No hay arbitros creados por el momento..."/>
            }
        </DisenioPaginas>
    )
}
