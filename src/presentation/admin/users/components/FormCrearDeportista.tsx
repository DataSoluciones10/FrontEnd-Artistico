import { useState } from 'react';

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { AvatarScreen, TFAutocompleteMultiple, TFAutocompleteRegionCity, TFAutocompleteSimple, TFDateField, TFInputPrecio, TFSelect, TFSelectSencillo, TFTextField, TFTextFieldIcon } from '../../../components';

import { epsData, iconos, ramaData, tipoDocumento, tipoPatin } from '../../../../data';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { ambos, correo, longitudExacta, maxLongitud, minimoItems, minLongitud, requerido, todas } from '../../../../helpers';






export const FormCrearDeportista = ({ funcion, datos, update=false }:any) => {


    const { profesores } = useUsuarios();
    const { clubes } = useClubes();
    const { startLoadingCitys, citys, regiones } = useSistema();
    const { funcionImagen } = useImagenes();

    const [cargando, setCargando] = useState(false);


    const form = useForm({
        defaultValues: datos,
        onSubmit: async({ value }) => {
            setCargando(true);
            const resp = await funcion(value)
            setCargando(false);
            if(resp) {
                form.reset();
                funcionImagen(undefined);
            }
        },
    });




    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                {/* Componente de Cargar Imagen */}
                <AvatarScreen carpeta="deportistas"/>

                <Grid item xs={12} sm={6}>
                    <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                        {(field) => <TFTextField field={field} label="Nombre Completo" placeholder="Nombre Completo" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                        {(field) => <TFTextField field={field} label="Correo Electronico" type="email" placeholder="Correo Electronico" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="tipo_documento" validators={ambos(requerido)}>
                        {(field) => <TFSelectSencillo field={field} label="Tipo de Documento" options={tipoDocumento} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="cedula" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Cedula" type="number" placeholder="Cedula" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="movil" validators={ambos(todas(requerido, longitudExacta(10, 'El movil debe tener 10 dígitos')))}>
                        {(field) => <TFTextField field={field} label="Telefono" type="number" placeholder="Telefono" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="fechaNacimiento" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha Nacimiento" />}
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

                <Grid item xs={12} md={6}>
                    <form.Field name="rama" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="Rama" options={ramaData} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="profesor" validators={ambos(minimoItems(1, 'Debe seleccionar por lo menos una profesor'))}>
                        {(field) => <TFAutocompleteMultiple field={field} label="Profesores" options={profesores} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} md={6}>
                    <form.Field name="patin" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="Tipo de Patin" options={tipoPatin} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="club" validators={ambos(minimoItems(1, 'Debe seleccionar por lo menos una organización'))}>
                        {(field) => <TFAutocompleteMultiple field={field} label="Organización" options={clubes} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="talla" validators={ambos(requerido)}>
                        {(field) => <TFTextFieldIcon field={field} label="Estatura" type="number" placeholder="1.50" signo="Mts" position="end" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="peso" validators={ambos(requerido)}>
                        {(field) => <TFTextFieldIcon field={field} label="Peso" type="number" placeholder="10.5" signo="Kg" position="end" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="eps" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="EPS" options={epsData} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="mensualidad">
                        {(field) => <TFInputPrecio field={field} label="Mensualidad" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="dias_pagos">
                        {(field) => <TFTextField field={field} label="Dias Pagos" type="number" placeholder="Dias Pagos" />}
                    </form.Field>
                </Grid>

                {(update) &&
                <Grid item xs={12} sm={6}>
                    <form.Field name="estado">
                        {(field) => <TFSelect field={field} label="Estado" options={[{ label:'Activo', value:true }, { label:'Inactivo', value:false }]} />}
                    </form.Field>
                </Grid>
                }

                <Grid container sx={{display:'flex', justifyContent:'center', mt:3}}>
                    <Grid item xs={12} sm={8} sx={{width:'95%', mb:2}}>
                        <form.Field name="informacion">
                            {(field) => <TFTextField field={field} label="Información" placeholder="Información" multiline rows={3} />}
                        </form.Field>
                    </Grid>
                </Grid>

                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={ 6 } sm={ 3 }>
                        {(!cargando)
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                {update ? 'Editar' : 'Crear'}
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
    )
}
