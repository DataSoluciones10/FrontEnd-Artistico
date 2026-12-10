
import { useForm } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { TFDateField, TFSelectSencillo } from '../../../components';
import { tiposPago } from '../../../../data';
import { ambos, requerido } from '../../../../helpers';







export const FormBusquedaPagos = ({ chageFormValues }:any) => {


    const form = useForm({
        defaultValues: { inicio: '', final: '', tipo_pago: '' },
        onSubmit: ({ value }) => chageFormValues({ inicio: value.inicio, final: value.final, pago: value.tipo_pago }),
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
                    <form.Field name="tipo_pago">
                        {(field) => <TFSelectSencillo field={field} label="Estado de Pago" options={tiposPago} />}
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
