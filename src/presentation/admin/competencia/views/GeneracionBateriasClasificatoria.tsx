
import { useParams } from "react-router-dom";
import { useState } from "react";

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { iconos } from "../../../../data";
import { Box, Button, Grid } from "@mui/material"
import { LoadingButton } from "@mui/lab";
import { SelectNormal, TextFormField } from "../../../components";
import { useComponeteTemporadas } from "../../../../hooks";
import { useClasificatoriaStore } from "../../../../store";






export const GeneracionBateriasClasificatoria = () => {


    const { id } = useParams();
    const [cargando, setCargando] = useState(false);
    const { categoriaTem } = useComponeteTemporadas();
    const { startGenerarClasificatorias } = useClasificatoriaStore();
    



    const handleGenerarClasificatoria = async(values:any) => {
        setCargando(true);
        await startGenerarClasificatorias({...values, id});
        setCargando(false);
    }


    

    return (

        <Box sx={{width:'100%'}}>
            <Formik 
                initialValues={{
                    cantidad: '',
                    clasifican: '',
                    ronda: (categoriaTem && categoriaTem.ronda_activa) ? categoriaTem.ronda_activa : '',
                    terminar: false,
                }}
                onSubmit={ ( values: any ) => {
                    handleGenerarClasificatoria(values);
                }}
                validationSchema={
                    Yup.object({
                        cantidad: Yup.string()
                            .required('Campo Requerido'),
                        ronda: Yup.string()
                            .required('Campo Requerido'),
                        clasifican: Yup.string()
                            .required('Campo Requerido'),
                    })
                }
            >
            { () => (
                <Form>
                    <Grid container spacing={2} >
                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Cantidad X Grupo" 
                                type="number" 
                                placeholder='Cantidad X Grupo' 
                                fullWidth
                                name="cantidad"
                                size='small'
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Numero de Ronda" 
                                type="number" 
                                placeholder='Numero de Ronda' 
                                fullWidth
                                name="ronda"
                                size='small'
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Cantidad Clasifican" 
                                type="number" 
                                placeholder='Cantidad Clasifican' 
                                fullWidth
                                name="clasifican"
                                size='small'
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <SelectNormal
                                size='small'
                                label="Terminada" 
                                type="text" 
                                placeholder='Terminada' 
                                fullWidth
                                name="terminar"
                                options={[{name:'Si', valor:true}, {name:'No', valor:false}]}
                            />
                        </Grid>
                    </Grid>

                    <Grid container sx={{ my:3, display:'flex', justifyContent:'start' }}>
                        <Grid item xs={12} sm={6}>
                            {(!cargando) 
                            ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                    Generar Series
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
