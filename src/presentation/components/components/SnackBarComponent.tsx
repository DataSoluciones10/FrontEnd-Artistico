
import { useEffect } from 'react';
import { Alert, AlertColor, Box, Snackbar } from '@mui/material'





interface Props {
    titulo: string;
    estado: AlertColor | undefined;
    subtitulo?: string;
    isOpen: boolean;
    onClose: () => void;

}





export const SnackBarComponent = ({ titulo, estado, isOpen, onClose }: Props) => {



    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                onClose && onClose(); 
            }, 5000); 
            return () => clearTimeout(timer);
        }
    }, [isOpen, onClose]);



    const handleClose = (_?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') return;
        onClose();
    };





    return (

        <Box sx={{ display: 'flex', justifyContent:'center', width:'100%', height:'100%'}}>
            <Snackbar open={isOpen} autoHideDuration={5000} anchorOrigin={{vertical:'top', horizontal:'right'}}>
                <Alert
                    onClose={ handleClose }
                    severity={ estado }
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    { titulo }
                </Alert>
            </Snackbar>
        </Box>

    )
}
