
import { useState } from 'react';

import { Tab, Box } from '@mui/material';
import { DisenioSinBotones } from '../../../layouts';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { PagosCompletosFactura, PagosSaldosFactura, PagosSinAbonoFactura } from './';
import { useImagenes, useUsuarios } from '../../../../hooks';
import { ModalFormulario, ModalFormularioDos } from '../../../components';
import { FormularioAbonosFactura, TablaAbonosRealizados } from '../components';
import { useFacturaDeportistaStore } from '../../../../store';








export const ListadoFacturasDeportista = () => {


    const { toggleModalForm, modalFormDosToggle } = useImagenes();
    const { usuario, infoActiveUsuario } = useUsuarios();
    const { activeFacturaDeportista, startLimpiarFacturaActiva } = useFacturaDeportistaStore();

    const [value, setValue] = useState('1');



    const cerrarModal = () => {
        toggleModalForm(false);
        infoActiveUsuario(null);
    }


    const cerrarModal2 = () => {
        modalFormDosToggle(false);
        startLimpiarFacturaActiva();
    }


    const handleChange = ( _:any, newValue: string) => {
        setValue(newValue);
    };


    
    return (


        <DisenioSinBotones titulo="Facturas de Mes">
            <Box sx={{width:'100%', overflowX:'auto'}}>
                {/* <Box sx={{ maxWidth: { xs: 320, sm: 480, md: 720, lg: 960, xl: 1280 }, bgcolor: 'background.paper' }}> */}
                <Box sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>


                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <TabList onChange={handleChange} aria-label="lab API tabs example">
                                <Tab label="PAGOS" value="1" />
                                <Tab label="PENDIENTES" value="2" />
                                <Tab label="SIN ABONO" value="3" />
                            </TabList>
                        </Box>

                        <TabPanel value="1" sx={{p:0, mb:3, mt:2}}>
                            <PagosCompletosFactura />
                        </TabPanel>

                        <TabPanel value="2" sx={{p:0, mb:3, mt:2}}>
                            <PagosSaldosFactura />
                        </TabPanel>

                        <TabPanel value="3" sx={{p:0, mb:3, mt:2}}>
                            <PagosSinAbonoFactura />
                        </TabPanel>
                        
                    </TabContext>

                </Box>
            </Box>


            {/* Modal Abono de Pagos de Mensualidad */}
            <ModalFormulario titulo="Agregar Pago" onClose={cerrarModal} valor={usuario}>
                <FormularioAbonosFactura  />
            </ModalFormulario>
            

            {/* Visualizar Abonos */}
            <ModalFormularioDos titulo="Abonos Realizados" onClose={cerrarModal2} valor={activeFacturaDeportista}>
                <TablaAbonosRealizados />
            </ModalFormularioDos>


        </DisenioSinBotones>



        



    )

}
