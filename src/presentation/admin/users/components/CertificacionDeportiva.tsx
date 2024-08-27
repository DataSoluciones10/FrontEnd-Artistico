
import { useEffect, useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { AutocompleteNombre, DateFormScreen, TextFormField } from '../../../components';
import { FormDeportista } from '../../../../interfaces';
import { iconos } from '../../../../data';
import { useClubes, useImagenes, useUsuarios } from '../../../../hooks';
import { DescargasService } from '../../../../services';
import { descargarPDF } from '../../../../helpers';






export const CertificacionDeportiva = () => {


    const { usuario } = useUsuarios();
    const { clubes, startClubPorDirector } = useClubes();
    const { modalFormDosToggle } = useImagenes();

    const [cargando, setCargando] = useState(false);


    
    useEffect(() => {
        startClubPorDirector();
    }, [])




    const handleCrearInfo = async(value: FormDeportista) => {
        const nombreArchivo = `Certificado-${usuario.nombre.replaceAll(' ', '')}`
        setCargando(true);
        const data = await DescargasService.descargarCertificadoDeportivo({...value, deportista: usuario.id});
        setCargando(false);
        descargarPDF(data, nombreArchivo);
        if(data) {
            modalFormDosToggle(false);
        }
    }





    return (

        <Formik
            initialValues={{
                deportista: (usuario) ? usuario.nombre : '',
                club: '',
                fecha: '',
            }}
            onSubmit={ ( values: any ) => {
                handleCrearInfo(values);
            }}
            validationSchema={
                Yup.object({
                    deportista: Yup.string()
                            .required('Campo Requerido'),
                    club: Yup.string()
                            .required('Campo Requerido'),
                    fecha: Yup.string()
                            .required('Campo Requerido'),
                })
            }
        >
            { (formik) => (
            <Form>
                <Grid container spacing={2} sx={{display:'flex', justifyContent:'center'}}>

                    <Grid item xs={12}>
                        <TextFormField
                            disabled={true}
                            label="Deportista" 
                            type="text" 
                            placeholder='Deportista' 
                            fullWidth
                            name="deportista"
                        />
                    </Grid>


                    <Grid item xs={12}>
                        <AutocompleteNombre
                            label="Club" 
                            placeholder='Club' 
                            fullWidth
                            name="club"
                            options={clubes}
                            value={formik.values.club}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <DateFormScreen
                            label="Fecha" 
                            placeholder='Fecha' 
                            name="fecha"
                            value={formik.values.fecha}
                        />
                    </Grid>


                    <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'center' }}>
                        <Grid item xs={12} sm={8}>
                            {(!cargando) 
                            ?   <Button type="submit" variant="contained" fullWidth sx={{color:'white'}} startIcon={ iconos['save']}>
                                    Generar Certificado
                                </Button>
                            :   <LoadingButton loading fullWidth loadingPosition="start"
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
