
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Box, Grid } from '@mui/material';
import { Region } from '../../../../interfaces';
import { DisenioPaginas } from "../../../layouts";
import { SubirDocumentosClub } from '../../clubes/components';
import { AutocompleteRegionCity, AvatarScreen, CargandoMedio, TextFormField } from '../../../components';
import { useCompetencias, useImagenes, useSistema } from '../../../../hooks';


import dayjs from 'dayjs';







export const VerDetallesInscripcionClub = () => {


    const { id } = useParams();
    const { funcionImagen } = useImagenes();
    const { startLoadingCitys, citys, listadoRegiones, regiones } = useSistema();
    const { inscripcionClub, inscripcionClubXId, clearIncripcioneClub } = useCompetencias();




    useEffect(() => {
        if(id) { inscripcionClubXId(id) }
        return () => clearIncripcioneClub();
    }, [id])




    useEffect(() => {
        listadoRegiones();
        return () => funcionImagen(undefined);
    }, [])



    useEffect(() => {
        if(inscripcionClub){
            funcionImagen(inscripcionClub.entidad.img ?? '');
            startLoadingCitys(inscripcionClub.entidad.departamento);
        }
    }, [inscripcionClub]);





    return (

        <DisenioPaginas titulo="Detalles Entidad" url={1} add={false} subtitulo="Información de Entidad">
            {(!inscripcionClub)
            ?   <CargandoMedio titulo="Cargando Información..." />
            :    <Formik
                    initialValues={{
                        nombre: inscripcionClub.entidad.nombre ?? '',
                        director: inscripcionClub.entidad.director.nombre ?? '',
                        delegado: inscripcionClub.entidad.delegado.nombre ?? '',
                        nit: inscripcionClub.entidad.nit ?? '',
                        correo: inscripcionClub.entidad.correo ?? '',
                        movil: inscripcionClub.entidad.movil ?? '',
                        departamento: inscripcionClub.entidad.departamento ?? '',
                        ciudad: inscripcionClub.entidad.ciudad ?? '',
                        entidad: inscripcionClub.entidad.entidad ?? '',
                        fecha: (inscripcionClub.createdAt) ? dayjs(inscripcionClub.createdAt).format('DD[/]MMM[/]YYYY [a las] HH:mm:ss') : '',
                    }}
                    onSubmit={ ( values: any ) => {
                        console.log(values)
                    }}
                    validationSchema={
                        Yup.object({})
                    }
                >
            {(formik) => (
                <Form>
                <Grid container spacing={2} sx={{display:'flex', alignItems:'center'}}>

                    <AvatarScreen carpeta="clubes" bloqueo={true} />

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Nombre de la Entidad" 
                            type="text" 
                            placeholder='Nombre de la Entidad' 
                            fullWidth
                            name="nombre"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Director" 
                            type="text" 
                            placeholder='Director' 
                            fullWidth
                            name="director"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Delegado" 
                            type="text" 
                            placeholder='Delegado' 
                            fullWidth
                            name="delegado"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Nit" 
                            type="text" 
                            placeholder='Nit' 
                            fullWidth
                            name="nit"
                        />
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Correo Electronico" 
                            type="email" 
                            placeholder='Correo Electronico' 
                            fullWidth
                            name="correo"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Telefono" 
                            type="number" 
                            placeholder='Telefono' 
                            fullWidth
                            name="movil"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <AutocompleteRegionCity
                            size='small'
                            bloqueo={true}
                            label="Departamento" 
                            placeholder='Departamento' 
                            fullWidth
                            name="departamento"
                            options={regiones}
                            handleFunction={ (value: Region) => startLoadingCitys(value.id!) }
                            value={formik.values.departamento}
                        />
                    </Grid>  

                    <Grid item xs={12} sm={6}>
                        <AutocompleteRegionCity
                            size='small'
                            bloqueo={true}
                            label="Ciudad" 
                            placeholder='Ciudad' 
                            fullWidth
                            name="ciudad"
                            options={citys}
                            value={formik.values.ciudad}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Tipo de Entidad" 
                            type="text" 
                            placeholder='Tipo de Entidad' 
                            fullWidth
                            name="entidad"
                        />
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <TextFormField
                            size='small'
                            disabled={true}
                            label="Fecha de Inscripción" 
                            type="text" 
                            placeholder='Fecha de Inscripción' 
                            fullWidth
                            name="fecha"
                        />
                    </Grid>


                </Grid>
                </Form>
            )}
            </Formik>
            }

            {(inscripcionClub) &&
                <SubirDocumentosClub activeClub={inscripcionClub.entidad} />
            }

            <Box sx={{height:70}} />
        </DisenioPaginas>



    )
}
