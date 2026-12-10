
import { useEffect, useState } from 'react';
import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { AvatarScreen, TFAutocompleteNombre, TFAutocompleteRegionCity, TFSelectSencillo, TFTextField } from '../../../components';
import { entidades, iconos } from '../../../../data';
import { useClubes, useImagenes, useSistema, useUsuarios } from '../../../../hooks';
import { ambos, correo, longitudExacta, maxLongitud, minLongitud, requerido, todas } from '../../../../helpers';
import { SubirDocumentosClub } from './SubirDocumentosClub';








export const FormEditarClub = ({ bloqueo=false, update=false, datos=null, funcion }: any) => {



    const { imagen, funcionImagen } = useImagenes();
    const { startLoadingCitys, citys, listadoRegiones, regiones } = useSistema();
    const { profesores, adminAndProfesores } = useUsuarios();
    const { activeClub } = useClubes();

    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        listadoRegiones();
        return () => funcionImagen(undefined);
    }, [])



    useEffect(() => {
        adminAndProfesores();
    }, [])



    const form = useForm({
        defaultValues: datos,
        onSubmit: async({ value }) => {
            setCargando(true);
            const resp = await funcion({...value, img: imagen});
            setCargando(false);
            if(resp) {
                form.reset();
                funcionImagen(undefined);
            }
        },
    });




    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
        <Grid container spacing={2} sx={{display:'flex', alignItems:'center'}}>

            <AvatarScreen carpeta="clubes" bloqueo={bloqueo} contraste={bloqueo} />

            <Grid item xs={12} sm={6}>
                <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                    {(field) => <TFTextField field={field} label="Nombre de la Entidad" placeholder="Nombre de la Entidad" disabled={bloqueo} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={6}>
                <form.Field name="nit" validators={ambos(requerido)}>
                    {(field) => <TFTextField field={field} label="Nit" placeholder="Nit" disabled={bloqueo} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={6}>
                <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                    {(field) => <TFTextField field={field} label="Correo Electronico" type="email" placeholder="Correo Electronico" disabled={bloqueo} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={6}>
                <form.Field name="delegado" validators={ambos(requerido)}>
                    {(field) => <TFAutocompleteNombre field={field} label="Delegado" options={profesores} disabled={bloqueo} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={6}>
                <form.Field name="departamento" validators={ambos(requerido)}>
                    {(field) => <TFAutocompleteRegionCity field={field} label="Departamento" options={regiones} disabled={bloqueo} onChange={(option) => option && startLoadingCitys(option.id!)} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={6}>
                <form.Field name="ciudad" validators={ambos(requerido)}>
                    {(field) => <TFAutocompleteRegionCity field={field} label="Ciudad" options={citys} disabled={bloqueo} />}
                </form.Field>
            </Grid>


            <Grid item xs={12} sm={6}>
                <form.Field name="movil" validators={ambos(todas(requerido, longitudExacta(10, 'El movil debe tener 10 dígitos')))}>
                    {(field) => <TFTextField field={field} label="Telefono" type="number" placeholder="Telefono" disabled={bloqueo} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={6}>
                <form.Field name="entidad" validators={ambos(requerido)}>
                    {(field) => <TFSelectSencillo field={field} label="Entidad" options={entidades} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} sm={8} sx={{display:'flex', justifyContent:'center', alignItems:'center', mt:2}}>
                <form.Field name="descripcion">
                    {(field) => <TFTextField field={field} label="Descripción" placeholder="Descripción" multiline rows={3} disabled={bloqueo} />}
                </form.Field>
            </Grid>

            {(update) &&
                <SubirDocumentosClub activeClub={activeClub} />
            }

        </Grid>

        <Grid container sx={{my:4, display:'flex', justifyContent:'start'}}>
            <Grid item xs={6} sm={4}>
                {(!cargando)
                ?   <Button type="submit" variant="contained" fullWidth startIcon={ iconos['save']}>
                        { (update) ? 'Editar' : 'Crear'}
                    </Button>
                :   <LoadingButton loading loadingPosition="start"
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
