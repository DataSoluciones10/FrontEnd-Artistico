
import React from "react";
import { DialogTitle, Dialog, DialogContent, Typography, DialogActions, Button, Link } from '@mui/material';
import { useAuthStore } from "../../store";

import Swal from "sweetalert2";




export const ModalTerminosCondiciones = () => {

    const usuario = useAuthStore(state => state.usuario);
    const startLogout = useAuthStore(state => state.startLogout);
    const startTerminosCondiciones = useAuthStore(state => state.startTerminosCondiciones);
    

    const handleAceptar = async() => {
        const resp = await Swal.fire({
            title: 'Aceptar Terminos y Condiciones',
            text: '¿Estas seguro de aceptar terminos y condiciones.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            startTerminosCondiciones();
        }
    }


    const handleRechazar = async() => {
        const resp = await Swal.fire({
            title: 'Rechazar Terminos y Condiciones',
            text: '¿Estas seguro de rechazar terminos y condiciones.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            startLogout();
        }
    }



    return (
        <React.Fragment>
            <Dialog open={!usuario?.terminos} fullWidth maxWidth={'sm'} sx={{background:'rgba(0, 0, 0, 0.7)'}}>

                <DialogTitle sx={{m:0, p:2, display:'flex', justifyContent:'center', fontWeight:'bold'}} >
                    Terminos y Condiciones
                </DialogTitle>

                <DialogContent dividers sx={{maxHeight:'420px'}}>
                    <Typography variant="body1" gutterBottom>
                        En Joy Sports Logistic, tus datos personales serán tratados de acuerdo con la Ley 1581 de 2012 para brindarte un mejor servicio. Consulta nuestra política de privacidad para más detalles.  {' '} 

                        <Link href="/competencia/terminos/condiciones" target="_blank" underline="hover">
                            Haz click aqui  
                        </Link>
                        
                    </Typography>
                </DialogContent>

                <DialogActions sx={{display:'flex', justifyContent:'space-evenly', py:2}}>
                    <Button color='success' variant="contained" onClick={handleAceptar}>
                        Aceptar
                    </Button>
                    <Button color='error' variant="contained" onClick={handleRechazar}>
                        No Aceptar
                    </Button>
                </DialogActions>

            </Dialog>
        </React.Fragment>
    )
}
