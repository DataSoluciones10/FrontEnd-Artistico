
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';
import { Button, Grid } from '@mui/material';
import { TFAutocompleteNombre, TFAutocompleteSimple, TFDateField, TFTextField } from '../../../components';
import { LoadingButton } from '@mui/lab';
import { iconos, ramaData } from '../../../../data';
import { InscripcionClubService } from '../../../../services';
import { useCompetencias, useImagenes, useUsuarios } from '../../../../hooks';
import { ambos, minLongitud, requerido, todas } from '../../../../helpers';




export const FormInscribirNuevoDeportista = () => {


    const transformarDataClubes = async(id: string) => {
        const clubes = await InscripcionClubService.listadoClubXTemporadaXPatin(id);
        const data = clubes.map( ({ entidad }:any) => ( {id: entidad._id, nombre: entidad.nombre} ));
        setClubes(data);
    }


    const { id } = useParams();
    const { modalFormDosToggle } = useImagenes();
    const { inscripcionExtraordinaria, verificarInscripciones, crearInscripcionExta } = useCompetencias();
    const { deportista, startDeportistaPorID, clearActiveDeportista } = useUsuarios();

    const [cargando, setCargando] = useState(false);
    const [clubes, setClubes] = useState<any[]>([]);


    const form = useForm({
        defaultValues: {
            club: '',
            deportista: '',
            cedula: deportista ? deportista.cedula : '',
            rama: deportista ? deportista.deportista.rama : '',
            fechaNacimiento: deportista ? deportista.deportista.fechaNacimiento : '',
            numero_competencia: '',
        },
        onSubmit: async({ value }) => {
            if( !value.deportista ) return;
            setCargando(true);
            const resp = await crearInscripcionExta({ ...value, categoria_competencia: id});
            setCargando(false);

            if( resp ) {
                form.reset();
                modalFormDosToggle(false);
            }
        },
    });



    useEffect(() => {
        if( id ){ transformarDataClubes(id) }
    }, [id])



    // Al elegir deportista: llena sus datos
    useEffect(() => {
        if (deportista) {
            form.setFieldValue('cedula', deportista.cedula);
            form.setFieldValue('fechaNacimiento', deportista.deportista.fechaNacimiento);
            form.setFieldValue('rama', deportista.deportista.rama);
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




    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                <Grid item xs={12}>
                    <form.Field name="club" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteNombre field={field} label="Organización" options={clubes} onChange={(value) => value && handleBusquedaDeportista(value.id!)} />}
                    </form.Field>
                </Grid>

                {(inscripcionExtraordinaria.length > 0) &&
                <>
                <Grid item xs={12}>
                    <form.Field name="deportista" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteNombre field={field} label="Deportista" options={inscripcionExtraordinaria} onChange={(value) => value && handleActivarDeportista(value.id!)} />}
                    </form.Field>
                </Grid>

                {(deportista) &&
                <>
                <Grid item xs={12}>
                    <form.Field name="numero_competencia" validators={ambos(todas(requerido, minLongitud(3, 'Debe tener al menos 3 caracteres')))}>
                        {(field) => <TFTextField field={field} label="Numero Competencia" placeholder="Numero Competencia" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="cedula" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Cedula" type="number" placeholder="Cedula" disabled />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="fechaNacimiento" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha Nacimiento" disabled />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="rama" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="Rama" options={ramaData} disabled />}
                    </form.Field>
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
        </form>
    )
}
