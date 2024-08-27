
import React,  { useEffect, useState } from 'react';

import { Stack, Stepper, Step, StepLabel, StepIconProps, Typography } from '@mui/material';
import { ColorlibConnector, ColorlibStepIconRoot } from '../../../../theme';
import { iconos } from '../../../../data';


const steps = ['PUBLICIDAD', 'INSCRIPCIONES', 'PAGOS', 'EN_COMPETENCIA', 'TERMINADA', 'CERRADA'];




export const FasesTemporadaXPatin = ({ fases }:any) => {


    const [fase, setFase] = useState(0)


    useEffect(() => {
        if( fases ){
            const resp = steps.indexOf(fases);
            setFase(resp);
        }
    }, [fases])
    
    


    const ColorlibStepIcon = (props: StepIconProps) => {
        const { active, completed, className } = props;
    
        const icons: { [index: string]: React.ReactElement } = {
            1: React.cloneElement(iconos['camara'], { style: {fontSize:'17px'} }),
            2: React.cloneElement(iconos['inscripciones'], { style: {fontSize:'17px'} }),
            3: React.cloneElement(iconos['pago'], { style: {fontSize:'17px'} }),
            4: React.cloneElement(iconos['iniciar'], { style: {fontSize:'17px'} }),
            5: React.cloneElement(iconos['cerrada'], { style: {fontSize:'17px'} }),
            6: React.cloneElement(iconos['terminada'], { style: {fontSize:'17px'} }),
        };
    
        return (
        <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
            {icons[String(props.icon)]}
        </ColorlibStepIconRoot>
        );
    }
    




    return (


        <Stack sx={{width: '100%', px:0, py:4}}>
            <Stepper sx={{width:'100%'}} alternativeLabel activeStep={fase} connector={<ColorlibConnector />}>
            {steps.map((label) => (
                <Step key={label}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <Typography variant="h3" sx={{fontSize:'12px'}}>{label }</Typography>
                    </StepLabel>
                </Step>
            ))}
            </Stepper>
        </Stack>

    )

}
