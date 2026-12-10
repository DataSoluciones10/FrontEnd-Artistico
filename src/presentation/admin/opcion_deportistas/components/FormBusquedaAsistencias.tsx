
import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { TFDateField, TFSelectSencillo } from '../../../components';
import { ambos, requerido } from '../../../../helpers';







export const FormBusquedaAsistencias = ({ chageFormValues }:any) => {


    const form = useForm({
        defaultValues: { inicio: '', final: '', rol: '' },
        onSubmit: ({ value }) => chageFormValues({ inicio: value.inicio, final: value.final, rol: value.rol }),
    });



    return (
        <Grid container >
            <form style={{width:'100%'}} onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} sx={{display:'flex', alignItems:'center', mb:3}}>


                <Grid item xs={12} sm={4}>
                    <form.Field name="inicio" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha Inicial" mesAnio />}
                    </form.Field>
                </Grid>



                <Grid item xs={12} sm={4}>
                    <form.Field name="final" validators={ambos(requerido)}>
                        {(field) => <TFDateField field={field} label="Fecha Final" mesAnio />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} sm={4}>
                    <form.Field name="rol" validators={ambos(requerido)}>
                        {(field) => <TFSelectSencillo field={field} label="Tipo Rol" options={['PROFESOR', 'DEPORTISTA']} />}
                    </form.Field>
                </Grid>


                <Grid item xs={12} sx={{display:'flex', justifyContent:'center'}}>
                    <Grid item xs={12} sm={6} sx={{display:'flex', justifyContent:'center', textAlign:'center'}}>
                        <Button type="submit" variant="contained" fullWidth sx={{color:'white'}} >
                            Consultar
                        </Button>
                    </Grid>
                </Grid>

            </Grid>
            </form>
        </Grid>
    )
}
