
import { useEffect, useState } from 'react';
import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { AvatarScreen, TFAutocompleteNombre, TFAutocompleteRegionCity, TFSelect, TFSelectSencillo, TFTextField } from '../../../components';
import { useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { iconos, tiposCompetencia } from '../../../../data';
import { ambos, longitudExacta, maxLongitud, minLongitud, requerido, todas } from '../../../../helpers';




export const FormCrearCompetencia = ({ funcion, datos, update=false }:any) => {


    const { startLoadingCitys, citys, regiones } = useSistema();
    const { clearListUser, startListUserTipo, usuarios } = useUsuarios();
    const { funcionImagen } = useImagenes();

    const [cargando, setCargando] = useState(false);


    
    useEffect(() => {
        startListUserTipo('COMPETENCIA_ROL');
        return () => { clearListUser() }
    }, [])



    const form = useForm({
        defaultValues: datos,
        onSubmit: async({ value }) => {
            setCargando(true);
            const resp = await funcion(value);
            if(resp) {
                form.reset();
                funcionImagen(undefined);
            }
            setCargando(false);
        },
    });




    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                {/* Componente de Cargar Imagen */}
                <AvatarScreen carpeta="competencias"/>

                <Grid item xs={12} sm={6}>
                    <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                        {(field) => <TFTextField field={field} label="Nombre de Competencia" placeholder="Nombre de Competencia" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="nit" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Nit" type="number" placeholder="Nit" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="representante" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteNombre field={field} label="Representante" options={usuarios} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="movil" validators={ambos(todas(requerido, longitudExacta(10, 'El movil debe tener 10 dígitos')))}>
                        {(field) => <TFTextField field={field} label="Telefono" placeholder="Telefono" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="tipo_competencia" validators={ambos(requerido)}>
                        {(field) => <TFSelectSencillo field={field} label="Tipo de Competencia" options={tiposCompetencia} />}
                    </form.Field>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                    <form.Field name="departamento" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteRegionCity field={field} label="Departamento" options={regiones} onChange={(value) => value && startLoadingCitys(value.id!)} />}
                    </form.Field>
                </Grid>  

                <Grid item xs={12} sm={6}>
                    <form.Field name="ciudad" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteRegionCity field={field} label="Ciudad" options={citys} />}
                    </form.Field>
                </Grid>

                {(update) &&
                <Grid item xs={12} sm={6}>
                    <form.Field name="estado">
                        {(field) => <TFSelect field={field} label="Estado" options={[{ label:'Activo', value:true }, { label:'Inactivo', value:false }]} />}
                    </form.Field>
                </Grid>
                }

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
    )


    
}
