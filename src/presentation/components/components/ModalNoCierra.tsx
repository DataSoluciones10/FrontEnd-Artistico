
import React from 'react';

import { DialogTitle, IconButton, Dialog, DialogContent, DialogActions, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { CargandoMedio } from './CargandoMedio';
import { useModalStore } from '../../../store';





export const ModalNoCierra = ({ titulo="Sin Titulo", valor=true, padding=1, children, 
                                botones=false, funcion, funcion2 }:any) => {
    


                                    
    const { modalNoCierra, modalNoCierraToggle } = useModalStore();


    const handleModalClick = () => {
        modalNoCierraToggle(false)
    }




    return (
        
            <React.Fragment>
                <Dialog open={ modalNoCierra } fullWidth maxWidth={'sm'}>

                    <DialogTitle sx={{m:0, p:2}} >
                        { titulo }
                    </DialogTitle>
                    <IconButton onClick={handleModalClick} sx={{position:'absolute', right:8, top:8, color:'grey'}}>
                        <CloseIcon />
                    </IconButton>

                    <DialogContent dividers sx={{p:padding}}>
                        {(!valor)
                        ?   <CargandoMedio titulo="Cargando Información..."/>
                        : <>{ children }</>
                        }
                    </DialogContent>

                    {(botones) &&
                    <DialogActions sx={{display:'flex', justifyContent:'center', py:2}}>
                        <Button variant='contained' onClick={ funcion } >
                            Guardar
                        </Button>
                        <Button variant='contained' color="error" onClick={ funcion2 } >
                            Limpiar
                        </Button>
                    </DialogActions>
                    }

                </Dialog>
            </React.Fragment>
    )
}
