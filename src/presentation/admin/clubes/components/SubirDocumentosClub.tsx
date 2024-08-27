
import { useRef, useState } from "react";
import { useParams } from "react-router-dom";

import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import { BackdropScreen, ModalVerImagen, TooltipAndIcon } from "../../../components";
import { useClubes, useImagenes, useValidarRoles } from "../../../../hooks";
import { descargarImagenXUrl, getEnvVariables } from "../../../../helpers";

const { VITE_APP_API_URL: url } = getEnvVariables();





export const SubirDocumentosClub = ({activeClub}:any) => {


    const { id } = useParams();
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const { toggleModalImg } = useImagenes();
    const { startSubirDocumentos } = useClubes();
    const { isDirectorRol } = useValidarRoles();

    const [tipo, setTipo] = useState<string | null>(null);
    const [imagen, setImagen] = useState<string | null>(null);
    const [cargando, setCargando] = useState<boolean>(false);






    const handleInformacion = async(tipo:string) => {
        if(tipo) {
            setTipo(tipo!)
            fileInputRef.current?.click();
        }
    }



    const handleFileChange = async(event:any) => {
        const file = event.target.files[0];
        if (file && tipo) {
            setCargando(true);
            await startSubirDocumentos({ id, tipo, img:file })
            setCargando(false)
        }
    };



    const handleVerInfo = () => {
        if(activeClub?.rut) {
            setImagen(activeClub.rut);
            toggleModalImg(true);
        }
    };
    



    const handleDescargar = async() => {
        if(activeClub) {
            setCargando(true);
            await descargarImagenXUrl(`${url}/uploads/clubes/${activeClub?.rut}`, `Rut-${activeClub.nombre}`);
            setCargando(false)
        }
        
    }





    return (
        <>
            <BackdropScreen cargando={cargando} titulo="Espere por favor, generando su solicitud..." />

            <Grid item xs={12} sx={{mt:3}}>
                <Card elevation={5} sx={{width:'100%', my:1, height:70 }}>
                    <CardContent sx={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                        <Box sx={{ flexGrow:1, textAlign:'left' }}>
                            <Typography variant="h2">Imagen Rut</Typography>
                        </Box>

                        <Box sx={{ display:'flex', gap:0.3 }}>
                            {(isDirectorRol()) &&
                            <TooltipAndIcon
                                titulo='Subir Imagen'
                                icono='save'
                                onClick={ () => handleInformacion('rut') }
                            />
                            }

                            <TooltipAndIcon
                                titulo='Ver Imagen Rut'
                                icono='ver'
                                onClick={ () => handleVerInfo() }
                                disabled={!activeClub?.rut}
                            />

                            <TooltipAndIcon
                                titulo='Descargar Imagen'
                                icono='descargar'
                                onClick={ () => handleDescargar() }
                                disabled={!activeClub?.rut}
                            />
                        </Box>
                    </CardContent>
                </Card>
            </Grid>


            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />


            <ModalVerImagen img={imagen} carpeta="clubes" />
        
        </>
    )



}
