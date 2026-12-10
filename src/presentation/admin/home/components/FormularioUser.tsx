
import { useEffect, useState } from 'react';
import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { AvatarScreen, TFAutocompleteRegionCity, TFSelectSencillo, TFTextField } from '../../../components';
import { usePerfilUsuario, useSistema } from '../../../../hooks';
import { documentoMayor, iconos } from '../../../../data';
import { ambos, longitudExacta, maxLongitud, minLongitud, requerido, todas } from '../../../../helpers';



export const FormularioUser = ({ datos, update }:any) => {


    const { handleUpdateInfo } = usePerfilUsuario();
    const { startLoadingCitys, citys, regiones, listadoRegiones } = useSistema();
    const [cargando, setCargando] = useState(false);


    useEffect(() => {
        listadoRegiones();
    }, [])


    const form = useForm({
        defaultValues: datos,
        onSubmit: async({ value }) => {
            setCargando(true);
            await handleUpdateInfo(value);
            setCargando(false);
        },
    });



    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                {/* Componente de Cargar Imagen */}
                <AvatarScreen carpeta="usuarios"/>

                <Grid item xs={12} sm={6}>
                    <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                        {(field) => <TFTextField field={field} label="Nombre Completo" placeholder="Nombre Completo" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="tipo_documento" validators={ambos(requerido)}>
                        {(field) => <TFSelectSencillo field={field} label="Tipo de Documento" options={documentoMayor} />}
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
                    <form.Field name="departamento" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteRegionCity field={field} label="Departamento" options={regiones} onChange={(option) => option && startLoadingCitys(option.id!)} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="ciudad" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteRegionCity field={field} label="Ciudad" options={citys} />}
                    </form.Field>
                </Grid>

            </Grid>

            <Grid container sx={{mt:3, mb:5, display:'flex', justifyContent:'center' }}>
                <Grid item xs={12} sm={6}>
                    {(!cargando)
                    ?   <Button type="submit" fullWidth variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                            { (!update) ? 'Crear' : 'Editar' }
                        </Button>
                    :   <LoadingButton loading fullWidth loadingPosition="start"
                            startIcon={iconos['save']} variant="contained"
                        >
                            Loading...
                        </LoadingButton>
                    }
                </Grid>
            </Grid>

        </form>
    )
}
