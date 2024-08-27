
import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { SelectSencillo } from '../../../components';
import { DateMonthYear } from '../../../components/inputs/DateMonthYear';







export const FormBusquedaAsistencias = ({ chageFormValues }:any) => {


    
    const handleBuscarInfo = (valor:any) => {
        chageFormValues({
            inicio: valor.inicio,
            final: valor.final,
            rol: valor.rol,
        });
    }



    return (
        <Grid container >
            <Formik
                initialValues={{
                    inicio: '',
                    final: '',
                    rol: '',
                }}
                onSubmit={ (values) => {
                    handleBuscarInfo(values);
                }}
                validationSchema={
                    Yup.object({
                        inicio: Yup.string()
                                .required('Campo Requerido'),
                        final: Yup.string()
                                .required('Campo Requerido'),
                        rol: Yup.string()
                                .required('Campo Requerido'),
                    })
                }
            >
            {() => (

                <Form style={{width:'100%'}}>
                <Grid container spacing={2} sx={{display:'flex', alignItems:'center', mb:3}}>


                    <Grid item xs={12} sm={4}>
                        <DateMonthYear
                            size="small"
                            label="Fecha Inicial" 
                            placeholder='Fecha Inicial' 
                            name="inicio"
                        />
                    </Grid>



                    <Grid item xs={12} sm={4}>
                        <DateMonthYear 
                            size="small"
                            label="Fecha Final" 
                            placeholder='Fecha Final' 
                            name="final"
                        />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <SelectSencillo
                            size="small"
                            label="Tipo Rol" 
                            type="text" 
                            placeholder='Tipo Rol' 
                            fullWidth
                            name="rol"
                            options={['PROFESOR', 'DEPORTISTA']}
                        />
                    </Grid>


                    <Grid item xs={12} sx={{display:'flex', justifyContent:'center'}}>
                        <Grid item xs={12} sm={6} sx={{display:'flex', justifyContent:'center', textAlign:'center'}}>
                            <Button type="submit" variant="contained" fullWidth sx={{color:'white'}} >
                                Consultar
                            </Button>
                        </Grid>
                    </Grid>

                    </Grid>
                </Form>
            )}
            </Formik>
        </Grid>
    )
}
