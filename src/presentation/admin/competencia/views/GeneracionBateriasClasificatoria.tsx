
import { useParams } from "react-router-dom";
import { useState } from "react";

import { useForm } from '@tanstack/react-form';

import { iconos } from "../../../../data";
import { Box, Button, Grid } from "@mui/material"
import { LoadingButton } from "@mui/lab";
import { TFSelect, TFTextField } from "../../../components";
import { useComponeteTemporadas } from "../../../../hooks";
import { useClasificatoriaStore } from "../../../../store";
import { ambos, requerido } from "../../../../helpers";






export const GeneracionBateriasClasificatoria = () => {


    const { id } = useParams();
    const [cargando, setCargando] = useState(false);
    const { categoriaTem } = useComponeteTemporadas();
    const { startGenerarClasificatorias } = useClasificatoriaStore();
    



    const form = useForm({
        defaultValues: {
            cantidad: '',
            clasifican: '',
            ronda: (categoriaTem && categoriaTem.ronda_activa) ? categoriaTem.ronda_activa : '',
            terminar: false,
        },
        onSubmit: async({ value }) => {
            setCargando(true);
            await startGenerarClasificatorias({...value, id});
            setCargando(false);
        },
    });


    

    return (

        <Box sx={{width:'100%'}}>
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container spacing={2} >
                    <Grid item xs={12} sm={6}>
                        <form.Field name="cantidad" validators={ambos(requerido)}>
                            {(field) => <TFTextField field={field} label="Cantidad X Grupo" type="number" placeholder="Cantidad X Grupo" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="ronda" validators={ambos(requerido)}>
                            {(field) => <TFTextField field={field} label="Numero de Ronda" type="number" placeholder="Numero de Ronda" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="clasifican" validators={ambos(requerido)}>
                            {(field) => <TFTextField field={field} label="Cantidad Clasifican" type="number" placeholder="Cantidad Clasifican" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="terminar">
                            {(field) => <TFSelect field={field} label="Terminada" options={[{ label:'Si', value:true }, { label:'No', value:false }]} />}
                        </form.Field>
                    </Grid>
                </Grid>

                <Grid container sx={{ my:3, display:'flex', justifyContent:'start' }}>
                    <Grid item xs={12} sm={6}>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                Generar Series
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
