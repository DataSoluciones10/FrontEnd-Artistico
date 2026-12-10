
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import { useForm } from '@tanstack/react-form';

import { LoadingButton } from '@mui/lab';
import { Box, Button, Grid } from '@mui/material';
import { TFAutocompleteSimple, TFSelect, TFSelectSencillo, TFTextField } from '../../../components';
import { iconos, ramaData, tipoPrueba } from '../../../../data';
import { useComponeteTemporadas } from '../../../../hooks';
import { ambos, categoriasXTipoCompetencia, requerido, requeridoBool } from '../../../../helpers';






export const FormularioInicioCompetencia = () => {


    const { id } = useParams();
    const { categoriaTem, activarPrueba } = useComponeteTemporadas();
    const [cargando, setCargando] = useState(false)
    
    

    const form = useForm({
        defaultValues: {
            rama: (categoriaTem) ? categoriaTem.rama_activa : '',
            categoria: (categoriaTem) ? categoriaTem.categoria_activa : '',
            prueba: (categoriaTem) ? categoriaTem.prueba_activa : '',
            metros: (categoriaTem && categoriaTem.metros_activa) ? categoriaTem.metros_activa : '',
            clasificatoria: (categoriaTem) ? categoriaTem.clasificatoria : false,
        },
        onSubmit: async({ value }) => {
            setCargando(true);
            await activarPrueba({...value, id})
            setCargando(false);
        },
    });

    


    return (

        <Box sx={{width:'100%'}}>
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container spacing={2} >

                    <Grid item xs={12}>
                        <form.Field name="clasificatoria" validators={ambos(requeridoBool)}>
                            {(field) => <TFSelect field={field} label="Clasificatoria" options={[{ label:'Si Generar', value:true }, { label:'No Generar', value:false }]} />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="rama" validators={ambos(requerido)}>
                            {(field) => <TFAutocompleteSimple field={field} label="Rama" options={ramaData} />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="categoria" validators={ambos(requerido)}>
                            {(field) => <TFSelectSencillo field={field} label="Categoria" options={categoriasXTipoCompetencia(categoriaTem?.competencia, categoriaTem?.titulo)} />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="prueba" validators={ambos(requerido)}>
                            {(field) => <TFAutocompleteSimple field={field} label="Tipo Prueba" options={tipoPrueba} />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="metros" validators={ambos(requerido)}>
                            {(field) => <TFTextField field={field} label="Metros a Correr" type="number" placeholder="Metros a Correr" />}
                        </form.Field>
                    </Grid>
                </Grid>

                <Grid container sx={{ my:3, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={12} sm={6}>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                Generar Datos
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
        </Box>
    )
}
