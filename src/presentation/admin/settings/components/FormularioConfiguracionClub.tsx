import { useEffect, useState } from 'react';

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab/';
import { TFAutocompleteNombre, TFInputPrecio, TFTextField } from '../../../components';
import { iconos } from '../../../../data';
import { useClubes } from '../../../../hooks';
import { ambos, requerido } from '../../../../helpers';





export const FormularioConfiguracionClub = ({ funcion, datos, update=false, sm=6 }:any) => {


    const { clubes, startClubPorDirector } = useClubes();
    const [cargando, setCargando] = useState(false);



    useEffect(() => {
        startClubPorDirector();
    }, [])


    const form = useForm({
        defaultValues: datos,
        onSubmit: async({ value }) => {
            setCargando(true);
            const resp = await funcion(value)
            setCargando(false);
            if(resp) form.reset();
        },
    });



    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                <Grid item xs={12} sm={sm}>
                    <form.Field name="club" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteNombre field={field} label="Club" options={clubes} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={sm}>
                    <form.Field name="corte_pago" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Dia Corte Pago" type="number" placeholder="Dia Corte Pago" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={sm}>
                    <form.Field name="valor_pago" validators={ambos(requerido)}>
                        {(field) => <TFInputPrecio field={field} label="Valor de Pago" />}
                    </form.Field>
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
