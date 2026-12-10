
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { DisenioPaginas } from "../../../layouts";
import { AvatarScreen, CargandoMedio, TFAutocompleteRegionCity, TFSelect, TFTextField } from '../../../components';

import { iconos } from '../../../../data';
import { useClubes, useImagenes, useSistema } from '../../../../hooks';
import { ambos, longitudExacta, maxLongitud, minLongitud, requerido, requeridoBool, todas } from '../../../../helpers';

import Swal from 'sweetalert2';






export const EditarClubes = () => {


    const { id } = useParams();
    const { activeClub, startActiveClub, clearActiveClub, startUpdateClub } = useClubes();
    const { startLoadingCitys, citys, listadoRegiones, regiones} = useSistema();
    const { imagen, funcionImagen } = useImagenes();

    const [cargandoMedio, setCargandoMedio] = useState(false);
    const [ciudadesCargadas, setCiudadesCargadas] = useState(false);



    const form = useForm({
        defaultValues: { nombre: '', descripcion: '', movil: '' as any, departamento: '', ciudad: '', estado: false },
        onSubmit: ({ value }) => handleUpdateInfo(value),
    });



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
            form.reset({
                nombre: activeClub.nombre ?? '',
                descripcion: activeClub.descripcion ?? '',
                movil: activeClub.movil ?? '',
                departamento: activeClub.departamento._id ?? '',
                ciudad: activeClub.ciudad._id ?? '',
                estado: activeClub.estado ?? false,
            });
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

            :   <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                    <Grid container spacing={2} >
                        
                        <AvatarScreen carpeta="clubes"/>

                        <Grid item xs={12} sm={6}>
                            <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                                {(field) => <TFTextField field={field} label="Nombre del Club" placeholder="Nombre del Club" />}
                            </form.Field>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <form.Field name="movil" validators={ambos(todas(requerido, longitudExacta(10, 'El movil debe tener 10 dígitos')))}>
                                {(field) => <TFTextField field={field} label="Telefono" type="number" placeholder="Telefono" />}
                            </form.Field>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <form.Field name="departamento" validators={ambos(requerido)}>
                                {(field) => <TFAutocompleteRegionCity field={field} label="Departamento" options={regiones} onChange={(option) => option && startLoadingCitys(option.id!)} />}
                            </form.Field>
                        </Grid>  

                        {citys &&
                        <Grid item xs={12} sm={6}>
                            <form.Field name="ciudad" validators={ambos(requerido)}>
                                {(field) => <TFAutocompleteRegionCity field={field} label="Ciudad" options={citys} />}
                            </form.Field>
                        </Grid>
                        }

                        <Grid item xs={12} sm={6}>
                            <form.Field name="estado" validators={ambos(requeridoBool)}>
                                {(field) => <TFSelect field={field} label="Estado" options={[{ label:'Activo', value:true }, { label:'Inactivo', value:false }]} />}
                            </form.Field>
                        </Grid>
                        
                        <Grid container sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>
                            <Grid item xs={12} sm={8} my={3}>
                                <form.Field name="descripcion" validators={ambos(todas(requerido, minLongitud(3, 'La descripción debe de ser de 3 caracteres o mas'), maxLongitud(200, 'La descripción debe de ser maximo de 200 caracteres')))}>
                                    {(field) => <TFTextField field={field} label="Descripción" placeholder="Descripción" multiline rows={3} />}
                                </form.Field>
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
                </form>
            }
        </DisenioPaginas>
    )
}
