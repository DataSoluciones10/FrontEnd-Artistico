
import { Fragment, useEffect, useState } from 'react';

import { useForm, useStore } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { TFAutocompleteMultiple, TFAutocompleteNombre, TFAutocompleteRegionCity, TFDateField, TFInputPrecio, TFTextField } from '../../../components';
import { useCompetencias, useSistema } from '../../../../hooks';
import { iconos } from '../../../../data';
import { ambos, maxLongitud, minimoItems, minLongitud, requerido, todas } from '../../../../helpers';



// Costos por tipo de patín: se piden solo si el patín está elegido
const costosPatin = [
    { patin:'RECREATIVO', nombre:'Recreativo', entidad:'valor_e_recreativo', deportista:'valor_d_recreativo' },
    { patin:'DEPARTAMENTAL', nombre:'Departamental', entidad:'valor_e_departamental', deportista:'valor_d_departamental' },
    { patin:'NOVATOS-A', nombre:'Novatos-A', entidad:'valor_e_novatos_a', deportista:'valor_d_novatos_a' },
    { patin:'NOVATOS-B', nombre:'Novatos-B', entidad:'valor_e_novatos_b', deportista:'valor_d_novatos_b' },
    { patin:'NOVATOS-C', nombre:'Novatos-C', entidad:'valor_e_novatos_c', deportista:'valor_d_novatos_c' },
    { patin:'EFICIENCIA-DEBUTANTES', nombre:'Eficiencia-Debutantes', entidad:'valor_e_debutantes', deportista:'valor_d_debutantes' },
];



export const FormTemporadas = ({ funcion, datos, update=false }:any) => {


    const { competencias } = useCompetencias();
    const { startLoadingCitys, citys, listadoRegiones, regiones, categoriasPatin, listadoCategoriaPatin } = useSistema();
    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        listadoRegiones();
    }, [])



    useEffect(() => {
        listadoCategoriaPatin();
    }, [])


    const form = useForm({
        defaultValues: datos,
        onSubmit: async({ value }) => {
            setCargando(true);
            const resp = await funcion({ ...value });
            if(resp) form.reset();
            setCargando(false);
        },
    });
    const tipoPatin: string[] = useStore(form.store, (state: any) => state.values.tipo_patin) || [];





    return (

        <Grid sx={{pt:1}}>
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                {(update) &&
                <Grid item xs={12} md={6}>
                    <form.Field name="competencia">
                        {(field) => <TFAutocompleteNombre field={field} label="Competencia" options={competencias} disabled />}
                    </form.Field>
                </Grid>
                }

                <Grid item xs={12} sm={6}>
                    <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                        {(field) => <TFTextField field={field} label="Nombre de temporada" placeholder="Nombre de temporada" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="departamento" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteRegionCity field={field} label="Departamento" options={regiones} onChange={(option) => option && startLoadingCitys(option.id!)} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="ciudad" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteRegionCity field={field} label="Ciudad" options={citys} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="fechaInicio" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha de Inicio" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="fechaFin" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha Fin Temporada" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="tipo_patin" validators={ambos(minimoItems(1, 'Debe seleccionar por lo menos una categoria de patin'))}>
                        {(field) => <TFAutocompleteMultiple field={field} label="Patin a Correr" options={categoriasPatin} valueKey="nombre" />}
                    </form.Field>
                </Grid>

                {costosPatin.filter(({ patin }) => tipoPatin.includes(patin)).map(({ patin, nombre, entidad, deportista }) => (
                <Fragment key={patin}>
                    <Grid item xs={12} sm={6}>
                        <form.Field name={entidad} validators={ambos(requerido)}>
                            {(field) => <TFInputPrecio field={field} label={`Costo Entidad ${nombre}`} />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name={deportista} validators={ambos(requerido)}>
                            {(field) => <TFInputPrecio field={field} label={`Costo Deportista ${nombre}`} />}
                        </form.Field>
                    </Grid>
                </Fragment>
                ))}



                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={ 6 } sm={ 3 }>
                        {(!cargando)
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                {(update) ? 'Editar' : 'Crear'}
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
        </Grid>
    )
}
