import { useEffect, useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { Grid } from '@mui/material';
import Swal from 'sweetalert2';
import { BotonesAndCargando, TFAutocompleteRegionCity, TFSelectSencillo, TFTextField } from '../../../components';
import { useSistema } from '../../../../hooks';
import { documentoMayor } from '../../../../data';
import { useAuthStore } from '../../../../store';
import { ambos, correo, longitudExacta, maxLongitud, minLongitud, requerido, todas } from '../../../../helpers';


export const FormularioUser = () => {

    const usuario = useAuthStore(state => state.usuario);
    const startEditarPerfil = useAuthStore(state => state.startEditarPerfil);
    const { startLoadingCitys, citys, regiones, listadoRegiones } = useSistema();
    const [cargando, setCargando] = useState(false);

    useEffect(() => { listadoRegiones(); }, []);
    useEffect(() => { if (usuario?.departamento) startLoadingCitys(usuario.departamento); }, [usuario?.departamento]);

    const form = useForm({
        defaultValues: {
            nombre: usuario?.nombre || '',
            correo: usuario?.correo || '',
            tipo_documento: usuario?.tipo_documento || '',
            cedula: usuario?.cedula || '',
            movil: usuario?.movil || '',
            departamento: usuario?.departamento || '',
            ciudad: usuario?.ciudad || '',
        },
        onSubmit: async ({ value }) => {
            const { isConfirmed } = await Swal.fire({
                title: 'Editar Perfil',
                text: '¿Está seguro de editar tu perfil?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí',
            });
            if (!isConfirmed) return;
            setCargando(true);
            await startEditarPerfil(value as any);
            setCargando(false);
        },
    });

    return (
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2}>

                <Grid item xs={12} sm={6}>
                    <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'Mínimo 3 caracteres'), maxLongitud(100, 'Máximo 100 caracteres')))}>
                        {(field) => <TFTextField field={field} label="Nombre Completo" placeholder="Nombre Completo" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="correo" validators={ambos(todas(requerido, correo))}>
                        {(field) => <TFTextField field={field} label="Correo Electrónico" placeholder="Correo Electrónico" type="email" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="tipo_documento" validators={ambos(requerido)}>
                        {(field) => <TFSelectSencillo field={field} label="Tipo de Documento" options={documentoMayor} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="cedula" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Cédula" placeholder="Cédula" type="number" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="movil" validators={ambos(todas(requerido, longitudExacta(10, 'El móvil debe tener 10 dígitos')))}>
                        {(field) => <TFTextField field={field} label="Teléfono" placeholder="Teléfono" type="number" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="departamento" validators={ambos(requerido)}>
                        {(field) => (
                            <TFAutocompleteRegionCity field={field} label="Departamento" options={regiones}
                                onChange={(option) => option && startLoadingCitys(option.id!)}
                            />
                        )}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="ciudad" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteRegionCity field={field} label="Ciudad" options={citys} />}
                    </form.Field>
                </Grid>

            </Grid>

            <Grid container sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
                <Grid item xs={12} sm={6}>
                    <BotonesAndCargando cargando={cargando} titulo="Editar Perfil" titulo2="Guardando..."
                        icon1="save" icon2="save" handleSubmit={form.handleSubmit}
                    />
                </Grid>
            </Grid>
        </form>
    );
};
