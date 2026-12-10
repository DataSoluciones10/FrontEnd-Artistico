
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { useForm, useStore } from '@tanstack/react-form';
import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { TFAutocompleteSimple, TFSelectSencillo } from '../../../components';
import { iconos, ramaData, tipoPrueba, tipoReportes } from '../../../../data';
import { useComponeteTemporadas, usePruebas } from '../../../../hooks';
import { ambos, categoriasXTipoCompetencia, requerido } from '../../../../helpers';




interface Props {
    cargando: boolean;
    funcion: (values: any) => Promise<void>
    funcionDeportista: (values: any) => Promise<void>
    deportistas?: any[],
    entidades?: any[],
    funcionEntidad?: any;
    clasificatoria?: boolean;
}




export const FormFiltroPruebas = ({ cargando, funcion, funcionDeportista, funcionEntidad=null, 
                                    deportistas=[], entidades=[], clasificatoria=false }:Props) => {


                                        
    const { id } = useParams();
    const { clearActiveListPruebas } = usePruebas();
    const { categoriaTem, categoriTemporadaXId, activeClearCategoria } = useComponeteTemporadas();



    useEffect(() => {
        if( id ){ categoriTemporadaXId(id) }
        return () => activeClearCategoria();
    }, [id]);



    const form = useForm({
        defaultValues: { tipoReporte: '', rama: '', categoria: '', prueba: '' },
        onSubmit: ({ value }) => funcion(value),
    });
    const values = useStore(form.store, (state) => state.values);



    return (
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2}>

                <Grid item xs={12}>
                    <form.Field name="tipoReporte" validators={ambos(requerido)}>
                        {(field) => <TFAutocompleteSimple field={field} label="Tipo Reporte" options={(funcionEntidad) ? tipoReportes : ['DEPORTISTAS']} onChange={clearActiveListPruebas} />}
                    </form.Field>
                </Grid>

                {(values.tipoReporte === 'DEPORTISTAS') && 
                <>
                    <Grid item xs={12} sm={6} md={4}>
                        <form.Field name="rama" validators={ambos(requerido)}>
                            {(field) => <TFAutocompleteSimple field={field} label="Rama" options={ramaData} />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6} md={4}>
                        <form.Field name="categoria" validators={ambos(requerido)}>
                            {(field) => <TFSelectSencillo field={field} label="Categoria" options={categoriasXTipoCompetencia(categoriaTem?.competencia, categoriaTem?.titulo)} />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6} md={4}>
                        <form.Field name="prueba" validators={ambos(requerido)}>
                            {(field) => <TFAutocompleteSimple field={field} label="Tipo Prueba" options={tipoPrueba} />}
                        </form.Field>
                    </Grid>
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

                {/* Descargar Informe de Clasificatorias */}
                {(clasificatoria) &&
                <Grid item xs={6} sx={{textAlign:'right'}}>
                    <Button variant="contained"  startIcon={ iconos['pdf']} onClick={ () => funcionDeportista(values) }>
                        Pdf Clasificatorias 
                    </Button>
                </Grid>
                }

                {/* Descargar Informe de Pruebas Deportistas o Entidades */}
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
