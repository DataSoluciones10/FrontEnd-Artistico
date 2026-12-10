
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from '@tanstack/react-form';

import { Box, Grid } from '@mui/material';
import { DisenioPaginas } from "../../../layouts";
import { SubirDocumentosClub } from '../../clubes/components';
import { AvatarScreen, CargandoMedio, TFAutocompleteRegionCity, TFTextField } from '../../../components';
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



    const form = useForm({
        defaultValues: { nombre: '', director: '', delegado: '', nit: '', correo: '', movil: '', departamento: '', ciudad: '', entidad: '', fecha: '' },
    });



    useEffect(() => {
        if(inscripcionClub){
            funcionImagen(inscripcionClub.entidad.img ?? '');
            startLoadingCitys(inscripcionClub.entidad.departamento);
            form.reset({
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
            });
        }
    }, [inscripcionClub]);





    return (

        <DisenioPaginas titulo="Detalles Entidad" url={1} add={false} subtitulo="Información de Entidad">
            {(!inscripcionClub)
            ?   <CargandoMedio titulo="Cargando Información..." />
            :   <form>
                <Grid container spacing={2} sx={{display:'flex', alignItems:'center'}}>

                    <AvatarScreen carpeta="clubes" bloqueo={true} />

                    <Grid item xs={12} sm={6}>
                        <form.Field name="nombre">
                            {(field) => <TFTextField field={field} label="Nombre de la Entidad" placeholder="Nombre de la Entidad" disabled />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="director">
                            {(field) => <TFTextField field={field} label="Director" placeholder="Director" disabled />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="delegado">
                            {(field) => <TFTextField field={field} label="Delegado" placeholder="Delegado" disabled />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="nit">
                            {(field) => <TFTextField field={field} label="Nit" placeholder="Nit" disabled />}
                        </form.Field>
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                        <form.Field name="correo">
                            {(field) => <TFTextField field={field} label="Correo Electronico" type="email" placeholder="Correo Electronico" disabled />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="movil">
                            {(field) => <TFTextField field={field} label="Telefono" type="number" placeholder="Telefono" disabled />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="departamento">
                            {(field) => <TFAutocompleteRegionCity field={field} label="Departamento" options={regiones} disabled />}
                        </form.Field>
                    </Grid>  

                    <Grid item xs={12} sm={6}>
                        <form.Field name="ciudad">
                            {(field) => <TFAutocompleteRegionCity field={field} label="Ciudad" options={citys} disabled />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="entidad">
                            {(field) => <TFTextField field={field} label="Tipo de Entidad" placeholder="Tipo de Entidad" disabled />}
                        </form.Field>
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <form.Field name="fecha">
                            {(field) => <TFTextField field={field} label="Fecha de Inscripción" placeholder="Fecha de Inscripción" disabled />}
                        </form.Field>
                    </Grid>


                </Grid>
                </form>
            }

            {(inscripcionClub) &&
                <SubirDocumentosClub activeClub={inscripcionClub.entidad} />
            }

            <Box sx={{height:70}} />
        </DisenioPaginas>



    )
}
