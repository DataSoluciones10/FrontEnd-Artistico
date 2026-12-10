
import { useEffect, useState } from 'react';

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { TFAutocompleteNombre, TFDateField, TFTextField } from '../../../components';
import { iconos } from '../../../../data';
import { useClubes, useImagenes, useUsuarios } from '../../../../hooks';
import { DescargasService } from '../../../../services';
import { ambos, descargarPDF, requerido } from '../../../../helpers';






export const CertificacionDeportiva = () => {


    const { usuario } = useUsuarios();
    const { clubes, startClubPorDirector } = useClubes();
    const { modalFormDosToggle } = useImagenes();

    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        startClubPorDirector();
    }, [])


    const form = useForm({
        defaultValues: { deportista: (usuario) ? usuario.nombre : '', club: '', fecha: '' },
        onSubmit: async({ value }) => {
            const nombreArchivo = `Certificado-${usuario.nombre.replaceAll(' ', '')}`
            setCargando(true);
            const data = await DescargasService.descargarCertificadoDeportivo({...value, deportista: usuario.id});
            setCargando(false);
            descargarPDF(data, nombreArchivo);
            if(data) {
                modalFormDosToggle(false);
            }
        },
    });





    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} sx={{display:'flex', justifyContent:'center'}}>

                <Grid item xs={12}>
                    <form.Field name="deportista" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Deportista" placeholder="Deportista" disabled />}
                    </form.Field>
                </Grid>


                <Grid item xs={12}>
                    <form.Field name="club" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteNombre field={field} label="Club" options={clubes} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12}>
                    <form.Field name="fecha" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha" />}
                    </form.Field>
                </Grid>


                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'center' }}>
                    <Grid item xs={12} sm={8}>
                        {(!cargando)
                        ?   <Button type="submit" variant="contained" fullWidth sx={{color:'white'}} startIcon={ iconos['save']}>
                                Generar Certificado
                            </Button>
                        :   <LoadingButton loading fullWidth loadingPosition="start"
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
