
import { useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';
import { Button, Grid, Link, Typography } from '@mui/material';
import { TFAutocompleteRegionCity, TFSelectSencillo, TFTextField } from '../../components';
import { LayoutAuth } from '../../layouts';
import { documentoMayor, iconos } from '../../../data';
import { useSistema } from '../../../hooks';
import { UsuariosService } from '../../../services';
import { ambos, correo, longitudExacta, maxLongitud, minLongitud, requerido, todas } from '../../../helpers';








export const RegisterScreen = () => {


    const navigate = useNavigate();
    const { startLoadingCitys, citys, regiones } = useSistema();
    const { listadoRegiones } = useSistema();



    useEffect(() => {
        listadoRegiones();
    }, [])




    const handleRegistrar = async(values:any) => {
        const resp = await UsuariosService.createDesdeRegister(values);
        if( resp ) {
            navigate('/auth/login');
        }
    }


    const form = useForm({
        defaultValues: { nombre: '', tipo_documento: '', cedula: '', correo: '', movil: '', departamento: '', ciudad: '' },
        onSubmit: ({ value }) => handleRegistrar(value),
    });




    return (

        <LayoutAuth subtitle="Patinaje Artistico">
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container spacing={2}>
                    <Grid item xs={ 12 }>
                        <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                            {(field) => <TFTextField field={field} label="Nombre Completo" placeholder="Nombre Completo" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={ 12 }>
                        <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                            {(field) => <TFTextField field={field} label="Correo Electronico" type="email" placeholder="Correo Electronico" autoComplete="on" />}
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

                    <Grid item xs={12}>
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


                    <Grid item xs={12} sx={{my:2}}>
                        <Button variant='contained' fullWidth type='submit'
                            sx={{color:"white", py:1.2}} startIcon={iconos['login']}
                        >
                            <Typography variant='body1'>Registro</Typography>
                        </Button>
                    </Grid>


                    <Grid container spacing={2} sx={{my:1, display:'flex', justifyContent:'center'}}>
                        <Grid item mr={-1}>
                            <Typography variant='body2' color="text.secondary" >
                                ¿Ya tienes una cuenta?
                            </Typography>
                        </Grid>
                        <Grid item >
                            <Link component={ RouterLink } underline="hover" color='primary.main' to="/auth/login">
                                <Typography variant='body1'sx={{mt:-0.3}} >Iniciar Sesión</Typography>
                            </Link>
                        </Grid>
                    </Grid>
                </Grid>
            </form>
        </LayoutAuth>
    )


}
