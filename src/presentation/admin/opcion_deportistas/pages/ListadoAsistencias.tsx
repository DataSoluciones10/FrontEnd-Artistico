
import React, { useState } from 'react';

import { Tab, Box } from '@mui/material';
import { DisenioSinBotones } from '../../../layouts';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { AsistenciaDeportistas, AsistenciaProfesores, NoAsistenciaDeportistas, NoAsistenciaProfesores } from '.';
import { useAuthStore } from '../../../../store';
import { iconos } from '../../../../data';






export const ListadoAsistencias = () => {


    const usuario = useAuthStore(state => state.usuario);
    const [value, setValue] = useState('1');


    const handleChange = ( _:any, newValue: string) => {
        setValue(newValue);
    };



    const tabs = [
        <Tab key="1" icon={React.cloneElement(iconos['bien'], { sx: { color: (value === '1') ? 'secondary.main' : 'inherit' } })} label="DEPORTISTA" value="1" />,
        <Tab key="2" icon={React.cloneElement(iconos['mal'], { sx: { color: (value === '2') ? 'red' : 'inherit' } })} label="DEPORTISTA" value="2" />
    ];

    if (['DIRECTOR_ROL', 'SUPER_ROL'].includes(usuario?.rol.nombre)) {
        tabs.push(
            <Tab key="3" icon={React.cloneElement(iconos['bien'], { sx: { color: (value === '3') ? 'secondary.main' : 'inherit' } })} label="PROFESOR" value="3" />,
            <Tab key="4" icon={React.cloneElement(iconos['mal'], { sx: { color: (value === '4') ? 'red' : 'inherit' } })} label="PROFESOR" value="4" />
        );
    }



    
    return (

        <DisenioSinBotones titulo="Asistencia Diaria">
            <Box sx={{width:'100%', overflowX:'auto'}}>
                <Box sx={{width:'100%', maxWidth:{xs:450, sm:'100%', md:'100%'}, overflowX:'auto'}}>

                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <TabList onChange={handleChange} aria-label="lab API tabs example">
                                { tabs }
                            </TabList>
                        </Box>

                        <TabPanel value="1" sx={{p:0, mt:2, mb:3}}>
                            <AsistenciaDeportistas />
                        </TabPanel>

                        <TabPanel value="2" sx={{p:0, mt:2, mb:3}}>
                            <NoAsistenciaDeportistas />
                        </TabPanel>

                        {(['DIRECTOR_ROL', 'SUPER_ROL'].includes(usuario?.rol.nombre)) &&
                        <>
                            <TabPanel value="3" sx={{p:0, mt:2, mb:3}}>
                                <AsistenciaProfesores />
                            </TabPanel>

                            <TabPanel value="4" sx={{p:0, mt:2, mb:3}}>
                                <NoAsistenciaProfesores />
                            </TabPanel>
                        </>
                        }

                    </TabContext>
                </Box>
            </Box>
        </DisenioSinBotones>
    )
}
