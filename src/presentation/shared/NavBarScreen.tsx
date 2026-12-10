
import React from 'react';
import { Toolbar, Box } from '@mui/material';
import { ModalTerminosCondiciones } from './ModalTerminosCondiciones';
import { useSidebarStore } from '../../store';
import { AppBar } from '../../theme';
import { iconos } from '../../data';
import { BotonNavBar } from '../components';




export const NavBarScreen = () => {

    const isSidebarOpen = useSidebarStore(state => state.isSidebarOpen);
    const toggleSidebarOpen = useSidebarStore(state => state.toggleSidebar);



    return (
        <AppBar position="fixed" open={isSidebarOpen} theme={undefined}>
        <Toolbar>
            <ModalTerminosCondiciones />

            <BotonNavBar mr={2}
                tooltip={isSidebarOpen ? "Cerrar opciones" : "Abrir opciones"}
                icon={React.cloneElement(iconos[isSidebarOpen ? "cerrar" : "principal"], { sx: { fontSize: 19 } })}
                onClick={toggleSidebarOpen}
            />

            <Box sx={{ flexGrow: 1 }} />

            {/* Acciones de la derecha: agregar aquí más BotonNavBar */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }} />

        </Toolbar>
        </AppBar>
    );
};
