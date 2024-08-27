
import { Grid } from "@mui/material"
import { AutocompleteNombre, AutocompleteSimple, SelectNormal } from "../../../components"
import { invitados, tipoPatin } from "../../../../data"
import { useClubes, useCompetencias } from "../../../../hooks";




export const FormularioInscripcionXClub = ({ formik, compe, setCompe, patin, setPatin }:any) => {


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
                <AutocompleteNombre
                    size="small"
                    label="Seleccione Competencia" 
                    placeholder='Seleccione Competencia' 
                    fullWidth
                    name="competencia"
                    options={competencias}
                    value={formik.values.competencia}
                    handleFunction={ (value: any) => buscarCompetencia(value) }
                />
            </Grid>

            <Grid item xs={12} md={6}>
                <AutocompleteSimple
                    size="small"
                    label="Tipo de Patin" 
                    placeholder='Tipo de Patin' 
                    fullWidth
                    name="patin"
                    options={tipoPatin}
                    value={formik.values.patin}
                    handleFunction={ (value: any) => buscarTipoPatin(value) }
                />
            </Grid>
            
            {(inscripcionActiva) && 
            <>
                <Grid item xs={12} md={6}>
                    <AutocompleteNombre
                        size="small"
                        label="Seleccione Club"
                        placeholder='Seleccione Club'
                        fullWidth
                        name="club"
                        options={clubes}
                        value={formik.values.club}
                    />
                </Grid>

                <Grid item xs={12} md={6}>
                    <SelectNormal
                        size="small"
                        type='text'
                        label="Club Invitado"
                        placeholder='Seleccione una opcion'
                        fullWidth
                        name="invitado"
                        options={invitados}
                        value={formik.values.invitado}
                    />
                </Grid>
            </>
            }

        
        </>

    )

}
