
import { useForm, useStore } from '@tanstack/react-form';

import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { TFAutocompleteSimple, TFSelectSencillo } from '../../../components';
import { iconos, ramaData, tipoPatin, tipoReportes } from '../../../../data';
import { useCompetencias, usePruebas } from '../../../../hooks';
import { ambos, categoriasXTipoCompetencia, requerido } from '../../../../helpers';




interface Props {
    cargando: boolean;
    deportistas: any[],
    entidades: any[],
    funcion: (values: any) => Promise<void>
    funcionDeportista: (values: any) => Promise<void>
    funcionEntidad: (values: any) => Promise<void>
}




export const FormFiltroGeneralCompetencia = ({ cargando, funcion, funcionDeportista, funcionEntidad, deportistas, entidades }:Props) => {


    const { competencia } = useCompetencias();
    const { clearActiveListPruebas } = usePruebas();


    const form = useForm({
        defaultValues: { tipoReporte: '', tipoPatin: '', rama: '', categoria: '' },
        onSubmit: ({ value }) => funcion(value),
    });
    const values = useStore(form.store, (state) => state.values);


    return (
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2}>

                <Grid item xs={6}>
                    <form.Field name="tipoReporte" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="Tipo Reporte" options={tipoReportes} onChange={clearActiveListPruebas} />}
                    </form.Field>
                </Grid>

                <Grid item xs={6}>
                    <form.Field name="tipoPatin" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="Tipo de Patin" options={tipoPatin} />}
                    </form.Field>
                </Grid>

                {(values.tipoReporte === 'DEPORTISTAS') &&
                <>
                    <Grid item xs={6}>
                        <form.Field name="rama" validators={ambos(requerido)}>
                            {(field) => <TFAutocompleteSimple field={field} label="Rama" options={ramaData} />}
                        </form.Field>
                    </Grid>

                    {(values.tipoPatin) &&
                    <Grid item xs={6}>
                        <form.Field name="categoria" validators={ambos(requerido)}>
                            {(field) => <TFSelectSencillo field={field} label="Categoria" options={categoriasXTipoCompetencia(competencia, values.tipoPatin)} />}
                        </form.Field>
                    </Grid>
                    }
                </>
                }
            </Grid>

            <Grid container sx={{mb:4, mt:3, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <Grid item xs={6}>
                    {(!cargando)
                    ?   <Button type="submit" variant="contained" startIcon={ iconos['consultar']}>
                            Consultar
                        </Button>
                    :   <LoadingButton loading loadingPosition="start" startIcon={iconos['save']} variant="contained">
                            Loading...
                        </LoadingButton>
                    }
                </Grid>


                {(deportistas.length > 0 || entidades.length > 0) &&
                    <>{(values.tipoReporte === 'DEPORTISTAS')
                    ?   <Grid item xs={6} sx={{textAlign:'right'}}>
                            <Button variant="contained"  startIcon={ iconos['pdf']} onClick={ () => funcionDeportista(values) }>
                                Pdf Deportistas
                            </Button>
                        </Grid>

                    :   <Grid item xs={6} sx={{textAlign:'right'}}>
                            <Button variant="contained"  startIcon={ iconos['pdf']} onClick={ () => funcionEntidad(values) }>
                                Pdf Entidad
                            </Button>
                        </Grid>
                    }
                    </>
                }
            </Grid>

        </form>

    )



}
