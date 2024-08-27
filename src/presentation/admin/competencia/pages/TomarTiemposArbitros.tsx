
import { useEffect, useState } from 'react';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { InputCronometro, AlertaInformativa, SnackBarComponent, FormTextAndNumber, AutocompleteNombre } from '../../../components';
import { DisenioConBanner } from '../../../layouts';
import { iconos } from '../../../../data';
import { useComponeteTemporadas, usePruebas } from '../../../../hooks';
import { useAuthStore, useClasificatoriaStore, useFaltasStore } from '../../../../store';
import { TablaPruebasXArbitroU10 } from '../components';

import Swal from 'sweetalert2';




export const TomarTiemposArbitros = () => {


    const usuario = useAuthStore(state => state.usuario);
    const { crearPrueba, listadoPruebasXArbitro } = usePruebas();
    const { categoriXArbitros, categoriaTem } = useComponeteTemporadas();
    const { startListadoClasificatoriaXArbitro, clearActiveListClasificatorias } = useClasificatoriaStore();
    const { faltas, startListadoFaltas, clearListadoFaltas } = useFaltasStore();

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarTitle, setSnackbarTitle] = useState<string>('');
    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        if (categoriaTem) {
            if (categoriaTem.clasificatoria) {
                startListadoClasificatoriaXArbitro();
            } else {
                listadoPruebasXArbitro();
            }
        }
    }, [categoriaTem]);



    useEffect(() => {
        startListadoFaltas();
        return () => {
            clearListadoFaltas();
            clearActiveListClasificatorias();
        }
    }, []);




    useEffect(() => {
        if(usuario && usuario.asignacion_arbitro) {
            categoriXArbitros({ 
                competencia: usuario?.asignacion_arbitro.competencia._id, 
                patin: usuario?.asignacion_arbitro.patin 
            })
        }
    }, [usuario]);




    const registrarTiempo = async(value:any, resetForm:any) => {

        if(!categoriaTem) { return Swal.fire('Error', 'NO estas asignado a ninguna competencia.', 'error') }

        setCargando(true);
        const resp = await crearPrueba({ 
            ...value, 
            categoria: categoriaTem.id,
            // usuario: usuario?.id,
            // categoria: '66ae39400f7da191540149d0'
            // competencia: usuario?.asignacion_arbitro.competencia._id, 
            // patin: usuario?.asignacion_arbitro.patin,
        });
        setCargando(false);
        if( resp ) { 
            resetForm();
            setSnackbarTitle(`Prueba ingresada con éxito numero: ${resp?.numero_competencia?.numero_competencia}`);
            setSnackbarOpen(true);
        }
    }



    return (
        <>
        {(usuario && usuario.asignacion_arbitro)
        ?   <DisenioConBanner titulo="Toma de Tiempos" categoria={categoriaTem}>
                {/* Mensaje exitoso de prueba realizadad */}
                <SnackBarComponent titulo={snackbarTitle} estado="success" isOpen={snackbarOpen} onClose={() => setSnackbarOpen(false)} />

                <Grid>
                    <Formik
                        initialValues={{
                            numero: '',
                            tiempo: '',
                            falta: '',
                        }}
                        onSubmit={ ( values: any, { resetForm } ) => {
                            registrarTiempo(values, resetForm);
                        }}
                        validationSchema={
                            Yup.object({
                                numero: Yup.string()
                                        .required('Campo Requerido'),
                                tiempo: Yup.string()
                                        .test('notAllZeros', 'El tiempo no puede ser "00:00:000"', function (value:any) {
                                            const [minutos, segundos, milisegundos] = value.split(':').map(Number);
                                            return !(minutos === 0 && segundos === 0 && milisegundos === 0);
                                        }).required('Campo Requerido'),
                            })
                        }
                    >
                    {(formik) => (
                        <Form>
                            <Grid container spacing={3} sx={{display:'flex', justifyContent:'center', mb:3}}>
                                <Grid item xs={10} sm={8} md={7}>
                                    <FormTextAndNumber
                                        label="Numero Deportista" 
                                        type="text" 
                                        placeholder='Numero Deportista' 
                                        fullWidth
                                        name="numero"
                                    />
                                </Grid>

                                <Grid item xs={10} sm={8} md={7}>
                                    <InputCronometro
                                        name="tiempo"
                                        label="Tiempo"
                                        value={ formik.values.tiempo }
                                    />
                                </Grid>

                                <Grid item xs={10} sm={8} md={7}>
                                    <AutocompleteNombre
                                        label="Falta o Amonestación" 
                                        placeholder='Falta o Amonestación' 
                                        fullWidth
                                        name="falta"
                                        options={faltas}
                                        value={formik.values.falta}
                                    />
                                </Grid>

                            </Grid>

                            <Grid item xs={12} sm={10} md={6} sx={{ mb:2, mt:3, display:'flex', justifyContent:'center' }}>
                                <>
                                {(!cargando)
                                ?   <Button type="submit" variant="contained" sx={{color:'white', py:3, borderRadius:'40px' }} 
                                        startIcon={iconos['save']}>
                                        Guardar Registro
                                    </Button>
                                :   <LoadingButton loading loadingPosition="start" startIcon={iconos['save']} variant="contained">
                                        Loading...
                                    </LoadingButton>
                                }
                                </>
                            </Grid>
                        </Form>
                    )}
                    </Formik>
                </Grid>

                {/* Tabla ultimos 10 resultados de pruebas ingresados */}
                <TablaPruebasXArbitroU10 />
            </DisenioConBanner>


        :   <Grid container sx={{height:'calc(100% - 67px)', background:'white', p:3}}>
                <AlertaInformativa titulo="Por el momento NO esta asignado a ninguna competencia, por favor verifique." />
            </Grid>   
        }
        </>
    )
}

