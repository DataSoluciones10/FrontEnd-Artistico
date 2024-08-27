
import { Box, Modal } from '@mui/material';
import { getEnvVariables } from '../../../helpers';
import { useImagenes } from '../../../hooks';

const { VITE_APP_API_URL: url } = getEnvVariables();






export const ModalVerImagen = ({ img, carpeta}:any) => {

    
    const { modalImagen, toggleModalImg } = useImagenes();




    const cerrarModal = () => {
        toggleModalImg(false);
    }




    return (

        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={ modalImagen }
            onClose={ cerrarModal }
            closeAfterTransition
        >
            <Box className="modal-estilo" sx={{width:{xs:'75%', sm:'65%', md:'50%'}}}>
                {
                (img) 
                ? <img style={{width:'100%'}} src={ `${url}/uploads/${carpeta}/${img}` } alt="" />
                : <img style={{width:'100%'}} src={`${url}/uploads/${carpeta}/xxxxxx`} alt="Imagen Pago" />
                }
            </Box>
        </Modal>
    )

}
