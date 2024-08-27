
import { useEffect } from "react";

import { Button, Grid } from "@mui/material"
import { ImagenDoc } from "../../../components"
import { useCompetencias, useImagenes } from "../../../../hooks";




export const ActualizarPDFCompetencia = () => {


    const { competencia, updateImgPDF } = useCompetencias();
    const { imagen, funcionImagen, toggleModalForm } = useImagenes();


    useEffect(() => {
        if(competencia){
            funcionImagen(competencia.imgpdf);
        }
    }, [competencia])



    const handleEditarPDF = async() => {
        const validar = ['string', 'undefined']
        if(validar.includes(typeof imagen)) {
            return toggleModalForm(false);
        }
        const data = { imgpdf: imagen, id: competencia?.id };
        await updateImgPDF(data);
        toggleModalForm(false);
    }





    return (

        <>
            <ImagenDoc carpeta='pdf_competencia' size={270} />

            <Grid container sx={{ mt:4, mb:2, display:'flex', justifyContent:'center' }}>
                <Grid item xs={ 12 } sm={ 6 }>
                    <Button variant='contained' fullWidth onClick={ handleEditarPDF }>
                        Editar Imagen
                    </Button>
                </Grid>
            </Grid>
        </>

    )


}
