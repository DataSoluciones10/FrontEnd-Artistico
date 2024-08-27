
import { Avatar, Button, Grid, Stack } from "@mui/material";
import { VisuallyHiddenInput } from "../../../theme";
import { useImagenes } from "../../../hooks";
import { getEnvVariables } from "../../../helpers";


const { VITE_APP_API_URL: url } = getEnvVariables();


interface Props {
    carpeta: string;
    bloqueo?: boolean;
    contraste?: boolean;
}



export const AvatarScreen = ({ carpeta, bloqueo=false, contraste=false }: Props) => {


    const { funcionImagen, imagen } = useImagenes();


    const handleFileChange = async( e:any ) => {
        funcionImagen(e.target.files[0]);
        // const file = e.target.files[0];
        // if(file) {
        //     onImageChange(file);
        // }
    }



    return (

        <>
            <Grid item xs={12} sx={{display:'flex', justifyContent:'center', mb:4, mt:1}}>
                <Stack >
                    <Button sx={{width:200, height:200, borderRadius:'50%'}} component="label" 
                        onChange={ handleFileChange } disabled={bloqueo}
                    >
                    {imagen 
                    ?    <Avatar
                            className={contraste ? "img-blanco-negro" : ''}
                            alt="Imagen Usuario" sx={{width:220, height:220}}
                            src={(typeof imagen === 'string') ? `${url}/uploads/${carpeta}/${imagen}` : URL.createObjectURL(imagen)}
                        />

                    :   <Avatar
                            alt="Imagen Usuario" sx={{width:200, height:200}}
                            // src={(typeof imagen === 'string') ? `${url}/uploads/usuarios/${imagen}` : URL.createObjectURL(imagen)}
                        />
                    }
                        <VisuallyHiddenInput type="file" />
                    </Button>
                </Stack>
            </Grid>
        </>
    )

}
