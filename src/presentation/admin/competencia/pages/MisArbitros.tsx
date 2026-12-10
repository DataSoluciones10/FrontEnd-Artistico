
import { useEffect, useState } from "react";

import { useForm } from '@tanstack/react-form';

import { Button, Grid } from "@mui/material"
import { LoadingButton } from "@mui/lab";
import { DisenioPaginas } from "../../../layouts"
import { useCompetencias, useUsuarios } from "../../../../hooks"
import { AlertaInformativa, CargandoMedio, TFAutocompleteNombre, TFAutocompleteSimple } from "../../../components";
import { TablaDeArbitros } from "../components";
import { iconos, tipoPatin } from "../../../../data";
import { ambos, requerido } from "../../../../helpers";





export const MisArbitros = () => {

    const { arbitros, isLoadingArbitro, listadoArbitros, updateArrayArbitros } = useUsuarios();
    const { competencias, listadoCompetencias } = useCompetencias();

    const [cargando, setCargando] = useState(false);
    const [data, setData] = useState([]);



    useEffect(() => {
        listadoArbitros();
    }, [])



    useEffect(() => {
        listadoCompetencias();
    }, [])



    const form = useForm({
        defaultValues: { competencia: '', patin: '', arbitros: [] as any[] },
        onSubmit: async({ value }) => {
            setCargando(true);
            const resp = await updateArrayArbitros(value);
            setCargando(false);

            if( resp ) {
                form.reset();
                setData([]);
            }
        },
    });




    if(isLoadingArbitro) {
        return (
            <DisenioPaginas titulo="Listado Arbitros" url="arbitros/create" add={true}>
                <CargandoMedio titulo="Cargando Mis Arbitros..." />
            </DisenioPaginas>
        )
    }



    return (

        <DisenioPaginas titulo="Listado Arbitros" url="arbitros/create" add={true}>
            {(arbitros.length > 0)
            ?   <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                    {(data.length > 0) &&
                    <Grid container spacing={2} >
                        <Grid item xs={12} md={6}>
                            <form.Field name="competencia" validators={ambos(requerido)}>
                                {(field) => <TFAutocompleteNombre field={field} label="Seleccione Competencia" options={competencias} />}
                            </form.Field>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <form.Field name="patin" validators={ambos(requerido)}>
                                {(field) => <TFAutocompleteSimple field={field} label="Tipo de Patin" options={tipoPatin} />}
                            </form.Field>
                        </Grid>
                    </Grid>
                    }


                    {/* Tabla de Deportistas a Inscribir */}
                    <TablaDeArbitros selected={data} setSelected={setData} form={form} />


                    {(data.length > 0) &&
                    <Grid container sx={{ my:4, display:'flex', justifyContent:'start' }}>
                        <Grid item xs={12} sm={7}>
                            {(!cargando) ? (
                                <Button type="submit" variant="contained" startIcon={iconos['save']}>
                                    Asignar Arbitros
                                </Button>
                            ) : (
                                <LoadingButton loading loadingPosition="start"
                                    startIcon={iconos['save']} variant="contained"
                                >
                                    Loading...
                                </LoadingButton>
                            )}
                        </Grid>
                    </Grid>
                    }

                </form>

            :   <AlertaInformativa titulo="No hay arbitros creados por el momento..."/>
            }
        </DisenioPaginas>
    )
}
