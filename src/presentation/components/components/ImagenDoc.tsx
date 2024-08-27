
import { Button, Grid, Stack } from "@mui/material";
import { VisuallyHiddenInput } from "../../../theme";
import { useImagenes } from "../../../hooks";
import { getEnvVariables } from "../../../helpers";

import nodoc from '../../../assets/imagenes/no-doc.jpg'; 

const { VITE_APP_API_URL: url } = getEnvVariables();


interface Props {
    carpeta: string;
    bloqueo?: boolean;
    contraste?: boolean;
    size?: number;
}



export const ImagenDoc = ({ carpeta, bloqueo=false, size=150 }: Props) => {


    const { funcionImagen, imagen } = useImagenes();



    const handleFileChange = async( e:any ) => {
        funcionImagen(e.target.files[0]);
    }



    return (

        <>
            <Grid item xs={12} sx={{display:'flex', justifyContent:'center', mb:1}}>
                <Stack >
                    <Button sx={{width:size, height:size, borderRadius:'15px'}} component="label" 
                        onChange={ handleFileChange } disabled={bloqueo}
                    >
                    {(imagen)
                    ?   <img src={(typeof imagen === 'string') 
                            ? `${url}/uploads/${carpeta}/${imagen}` 
                            : URL.createObjectURL(imagen)} 
                            style={{width:'100%', height:'100%'}}
                        />
                    
                    :   <img src={nodoc} alt="Imagen" style={{width:'100%'}} />
                    }

                        <VisuallyHiddenInput type="file" />

                    </Button>
                </Stack>
            </Grid>
        </>
    )

}
