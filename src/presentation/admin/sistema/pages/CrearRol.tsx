
import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { DisenioPaginas } from "../../../layouts";
import { TFTextField } from '../../../components';

import { iconos } from '../../../../data';
import { useSistema } from '../../../../hooks';
import { ambos, maxLongitud, minLongitud, requerido, todas } from '../../../../helpers';







export const CrearRol = () => {


    const { crearRol } = useSistema();


    const form = useForm({
        defaultValues: { nombre: '', name: '' },
        onSubmit: async({ value }) => {
            const resp = await crearRol(value);
            if(resp) form.reset();
        },
    });



    return (

        <DisenioPaginas titulo="Crear Rol" url="rol/list" add={false} subtitulo="Información de Rol">

            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >

                <Grid item xs={12} sm={6}>
                    <form.Field name="nombre" validators={ambos(todas(requerido, minLongitud(3, 'El nombre debe de ser de 3 caracteres o mas'), maxLongitud(100, 'El nombre debe de ser maximo de 100 caracteres')))}>
                        {(field) => <TFTextField field={field} label="Nombre del Rol" placeholder="Nombre del Rol" />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <form.Field name="name" validators={ambos(requerido)}>
                        {(field) => <TFTextField field={field} label="Full Rol" placeholder="Full Rol" />}
                    </form.Field>
                </Grid>

                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={ 6 } sm={ 3 }>
                        <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                            Crear
                        </Button>
                    </Grid>
                </Grid>

            </Grid>
            </form>

        </DisenioPaginas>

    )
}
