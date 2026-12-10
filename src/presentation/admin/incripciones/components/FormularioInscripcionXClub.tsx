
import { Grid } from "@mui/material"
import { TFAutocompleteNombre, TFAutocompleteSimple, TFSelect } from "../../../components"
import { invitados, tipoPatin } from "../../../../data"
import { useClubes, useCompetencias } from "../../../../hooks";
import { ambos, requerido, requeridoBool } from "../../../../helpers";




export const FormularioInscripcionXClub = ({ form, compe, setCompe, patin, setPatin }:any) => {


    const { clubes } = useClubes();
    const { competencias, confirmarTemporada, inscripcionActiva } = useCompetencias();


    const buscarCompetencia = (valor:any) => {
        setCompe(valor.id);
        if(patin && valor.id){
            confirmarTemporada({ competencia:valor.id, patin });
        }
    }



    const buscarTipoPatin = (valor:string) => {
        setPatin(valor);
        if(compe && valor){
            confirmarTemporada({ competencia:compe, patin: valor });
        }
    }




    return (

        <>
            <Grid item xs={12} md={6}>
                <form.Field name="competencia" validators={ambos(requerido)}>
                    {(field:any) => <TFAutocompleteNombre field={field} label="Seleccione Competencia" options={competencias} onChange={(value) => value && buscarCompetencia(value)} />}
                </form.Field>
            </Grid>

            <Grid item xs={12} md={6}>
                <form.Field name="patin" validators={ambos(requerido)}>
                    {(field:any) => <TFAutocompleteSimple field={field} label="Tipo de Patin" options={tipoPatin} onChange={(value) => value && buscarTipoPatin(value)} />}
                </form.Field>
            </Grid>

            {(inscripcionActiva) &&
            <>
                <Grid item xs={12} md={6}>
                    <form.Field name="club" validators={ambos(requerido)}>
                        {(field:any) => <TFAutocompleteNombre field={field} label="Seleccione Club" options={clubes} />}
                    </form.Field>
                </Grid>

                <Grid item xs={12} md={6}>
                    <form.Field name="invitado" validators={ambos(requeridoBool)}>
                        {(field:any) => <TFSelect field={field} label="Club Invitado" options={invitados} />}
                    </form.Field>
                </Grid>
            </>
            }


        </>

    )

}
