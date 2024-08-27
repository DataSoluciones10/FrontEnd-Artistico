
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { DisenioPaginas } from "../../../layouts";
import { AutocompleteRegionCity, AvatarScreen, CargandoMedio, SelectNormal, TextFormField } from '../../../components';

import { Region } from '../../../../interfaces';
import { iconos } from '../../../../data';
import { useClubes, useImagenes, useSistema } from '../../../../hooks';

import Swal from 'sweetalert2';






export const EditarClubes = () => {


    const { id } = useParams();
    const { activeClub, startActiveClub, clearActiveClub, startUpdateClub } = useClubes();
    const { startLoadingCitys, citys, listadoRegiones, regiones} = useSistema();
    const { imagen, funcionImagen } = useImagenes();

    const [cargandoMedio, setCargandoMedio] = useState(false);
    const [ciudadesCargadas, setCiudadesCargadas] = useState(false);



    useEffect(() => {
        listadoRegiones();
    }, [])

    

    useEffect(() => {
        if( id ) {
            startActiveClub(id);
        }
        return () => clearActiveClub();
    }, [id])



    useEffect(() => {
        if(activeClub){
            funcionImagen(activeClub.img);
            startLoadingCitys(activeClub.departamento._id);
            setCiudadesCargadas(true);
        }
        return () => funcionImagen(undefined);
    }, [activeClub])



    const handleUpdateInfo = async(value: any) => {
        setCargandoMedio(true);
        const resp = await Swal.fire({
            title: 'Actualizar Club',
            text: '¿Esta Seguro De Actualizar Este Club.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await startUpdateClub({...value, id, img: imagen});
            if( resp ){
                console.log('hacer accion');
            }
        }
        setCargandoMedio(false);
    }



    return (

        <DisenioPaginas titulo="Editar Club" url="clubes/list" add={false} subtitulo="Información de Club">
            {(!activeClub || !ciudadesCargadas)

            ?   <CargandoMedio titulo="Cargando Información" />

            :   <Formik
                    initialValues={{
                        nombre: activeClub.nombre ?? '',
                        descripcion: activeClub.descripcion ?? '',
                        movil: activeClub.movil ?? '',
                        departamento: activeClub.departamento._id ?? '',
                        ciudad: activeClub.ciudad._id ?? '',
                        estado: activeClub.estado ?? false,
                    }}
                    onSubmit={ ( values: any ) => {
                        handleUpdateInfo(values);
                    }}
                    validationSchema={
                        Yup.object({
                            nombre: Yup.string()
                                    .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                                    .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                                    .required('Campo Requerido'),
                            movil: Yup.string()
                                    .max(10, 'El movil debe de ser maximo de 10 caracteres')
                                    .min(10, 'El movil debe de ser minimo de 10 caracteres')
                                    .required('Campo Requerido'),
                            departamento: Yup.string()
                                    .required('Campo Requerido'),
                            ciudad: Yup.string()
                                    .required('Campo Requerido'),
                            descripcion: Yup.string()
                                    .min(3, 'La descripción debe de ser de 3 caracteres o mas')
                                    .max(200, 'La descripción debe de ser maximo de 200 caracteres')
                                    .required('Campo Requerido'),
                            estado: Yup.boolean()
                                    .required('Campo Requerido'),
                        })
                    }
                >
            
                { (formik) => (

                    <Form>
                    <Grid container spacing={2} >
                        
                        <AvatarScreen carpeta="clubes"/>

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Nombre del Club" 
                                type="text" 
                                placeholder='Nombre del Club' 
                                fullWidth
                                name="nombre"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Telefono" 
                                type="number" 
                                placeholder='Telefono' 
                                fullWidth
                                name="movil"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <AutocompleteRegionCity
                                label="Departamento" 
                                placeholder='Departamento' 
                                fullWidth
                                name="departamento"
                                options={regiones}
                                handleFunction={(valor:Region) => startLoadingCitys(valor.id!) } 
                                value={formik.values.departamento}
                            />
                        </Grid>  

                        {citys &&
                        <Grid item xs={12} sm={6}>
                            <AutocompleteRegionCity
                                label="Ciudad" 
                                placeholder='Ciudad' 
                                fullWidth
                                name="ciudad"
                                options={citys}
                                value={formik.values.ciudad}
                            />
                        </Grid>
                        }

                        <Grid item xs={12} sm={6}>
                            <SelectNormal
                                label="Estado" 
                                type="text" 
                                placeholder='Estado' 
                                fullWidth
                                name="estado"
                                options={[
                                    {name:'Activo', valor:true}, 
                                    {name:'Inactivo', valor:false}
                                ]}
                            />
                        </Grid>
                        
                        <Grid container sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>
                            <Grid item xs={12} sm={8} my={3}>
                                <TextFormField
                                    label="Descripción" 
                                    type="text" 
                                    placeholder='Descripción' 
                                    fullWidth
                                    name="descripcion"
                                    multiline
                                    rows={3}
                                />
                            </Grid>
                        </Grid>

                        <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                            <Grid item xs={ 6 } sm={ 3 }>
                                {(!cargandoMedio) 
                                ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                        Editar
                                    </Button>
                                :   <LoadingButton loading loadingPosition="start"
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
            }
        </DisenioPaginas>
    )
}
