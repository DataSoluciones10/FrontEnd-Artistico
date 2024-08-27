
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';
import { Button, Grid } from '@mui/material';
import { AutocompleteNombre, AutocompleteSimple, DateFormScreen, TextFormField } from '../../../components';
import { LoadingButton } from '@mui/lab';
import { iconos, ramaData } from '../../../../data';
import { InscripcionClubService } from '../../../../services';
import { useCompetencias, useImagenes, useUsuarios } from '../../../../hooks';




export const FormInscribirNuevoDeportista = () => {

    
    const transformarDataClubes = async(id: string) => {
        const clubes = await InscripcionClubService.listadoClubXTemporadaXPatin(id);
        const data = clubes.map( ({ entidad }:any) => ( {id: entidad._id, nombre: entidad.nombre} ));
        setClubes(data);
    }


    const { id } = useParams();
    const formikRef = useRef<any>(null);
    const { modalFormDosToggle } = useImagenes();
    const { inscripcionExtraordinaria, verificarInscripciones, crearInscripcionExta } = useCompetencias();
    const { deportista, startDeportistaPorID, clearActiveDeportista } = useUsuarios();

    const [cargando, setCargando] = useState(false);
    const [clubes, setClubes] = useState<any[]>([]);



    useEffect(() => {
        if( id ){ transformarDataClubes(id) }
    }, [id])



    useEffect(() => {
        if (deportista) {
            formikRef.current.setValues({
                ...formikRef.current.values,
                cedula: deportista.cedula,
                fechaNacimiento: deportista.deportista.fechaNacimiento,
                rama: deportista.deportista.rama,
            });
        }
    }, [deportista]);
    


    const handleBusquedaDeportista = (uid:string) => {
        if(uid) { 
            verificarInscripciones({entidad: uid, categoriaTem: id});
            clearActiveDeportista();
        }
    }

    

    const handleActivarDeportista = (id:string) => {
        if(id) { startDeportistaPorID(id) }
    }



    const handleCrearInfo = async(value:any, resetForm:any) => {
        setCargando(true);
        const resp = await crearInscripcionExta({ ...value, categoria_competencia: id});
        setCargando(false);

        if( resp ) {
            resetForm();
            modalFormDosToggle(false);
        } 
    }




    return (
        
        <Formik
            innerRef={formikRef}
            initialValues={{
                club: '',
                deportista: '',
                cedula: deportista ? deportista.cedula : '',
                rama: deportista ? deportista.deportista.rama : '',
                fechaNacimiento: deportista ? deportista.deportista.fechaNacimiento : '',
                numero_competencia: '',
            }}
            onSubmit={ ( values, { resetForm } ) => {
                handleCrearInfo(values, resetForm);
            }}
            validationSchema={
                Yup.object({
                    club: Yup.string()
                            .required('Campo Requerido'),
                    deportista: Yup.string()
                            .required('Campo Requerido'),
                    cedula: Yup.string()
                            .required('Campo Requerido'),
                    rama: Yup.string()
                            .required('Campo Requerido'),
                    fechaNacimiento: Yup.string()
                            .required('Campo Requerido'),
                    numero_competencia: Yup.string()
                            .min(3, 'Debe tener al menos 3 caracteres')
                            .required('Campo Requerido'),
                })
            }
        >
        { (formik) => (
        <Form>
            <Grid container spacing={2} >

                <Grid item xs={12}>
                    <AutocompleteNombre
                        label="Organización" 
                        placeholder='Organización' 
                        fullWidth
                        name="club"
                        options={clubes}
                        value={formik.values.club}
                        handleFunction={ (value: any) => handleBusquedaDeportista(value.id!) }
                    />
                </Grid>

                {(inscripcionExtraordinaria.length > 0) &&
                <>
                <Grid item xs={12}>
                    <AutocompleteNombre
                        label="Deportista" 
                        placeholder='Deportista' 
                        fullWidth
                        name="deportista"
                        options={inscripcionExtraordinaria}
                        value={formik.values.deportista}
                        handleFunction={ (value: any) => handleActivarDeportista(value.id!) }
                    />
                </Grid>

                {(deportista) &&
                <>
                <Grid item xs={12}>
                    <TextFormField
                        label="Numero Competencia" 
                        type="text" 
                        placeholder='Numero Competencia' 
                        fullWidth
                        name="numero_competencia"
                    />
                </Grid>

                <Grid item xs={12}>
                    <TextFormField
                        disabled
                        label="Cedula" 
                        type="number" 
                        placeholder='Cedula' 
                        fullWidth
                        name="cedula"
                    />
                </Grid>

                <Grid item xs={12}>
                    <DateFormScreen
                        bloqueo
                        label="Fecha Nacimiento" 
                        placeholder='Fecha Nacimiento' 
                        name="fechaNacimiento"
                        value={formik.values.fechaNacimiento}
                    />
                </Grid>

                <Grid item xs={12}>
                    <AutocompleteSimple
                        bloqueo
                        label="Rama" 
                        placeholder="Rama"
                        fullWidth
                        name="rama"
                        options={ramaData}
                        value={formik.values.rama}
                    />
                </Grid>
                </>
                }
                </>
                }


                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'center' }}>
                    <Grid item xs={10}>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']} fullWidth>
                                Crear
                            </Button>
                        :   <LoadingButton loading loadingPosition="start" startIcon={iconos['save']} variant="contained" fullWidth>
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
