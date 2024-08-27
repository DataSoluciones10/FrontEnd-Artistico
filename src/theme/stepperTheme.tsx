
import { styled } from '@mui/material/styles';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';





export const QontoStepIconRoot = styled('div')<{ ownerState: { active?: boolean } }>(
    ({ theme, ownerState }) => ({
    color: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#eaeaf0',
    display: 'flex',
    height: 22,
    alignItems: 'center',
    fontSize: ownerState.active ? '1.2rem' : '10px', 
    ...(ownerState.active && {
      color: `${theme.palette.success.main}`, 
    }),
    '& .QontoStepIcon-completedIcon': {
        color: '#00cc00',
        zIndex: 1,
        fontSize: 18,
    },
    '& .QontoStepIcon-circle': {
        width: 5,
        height: 5,
        borderRadius: '50%',
        backgroundColor: 'currentColor',
    },
    }),
);



export const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
    [`&.${stepConnectorClasses.alternativeLabel}`]: {
        top: 15,
        },
    [`&.${stepConnectorClasses.active}`]: {
        [`& .${stepConnectorClasses.line}`]: {
            backgroundImage: 
            `linear-gradient( 95deg, ${theme.palette.success.main} 0%, ${theme.palette.success.main} 50%, ${theme.palette.success.main} 100%)`,
        },
    },
    [`&.${stepConnectorClasses.completed}`]: {
        [`& .${stepConnectorClasses.line}`]: {
            backgroundImage: 
            `linear-gradient( 95deg, ${theme.palette.success.main} 0%, ${theme.palette.success.main} 50%, ${theme.palette.success.main} 100%)`,
        },
    },
    [`& .${stepConnectorClasses.line}`]: {
        height: 4,
        border: 0,
        backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
        borderRadius: 2,
    },
}));





export const ColorlibStepIconRoot = styled('div')<{
    ownerState: { completed?: boolean; active?: boolean };
}>(({ theme, ownerState }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#ccc',
    zIndex: 1,
    color: '#fff',
    width: 35,
    height: 35,
    display: 'flex',
    borderRadius: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    ...(ownerState.active && {
    backgroundImage:
        `linear-gradient( 136deg, ${theme.palette.success.main} 0%, ${theme.palette.success.main} 50%, ${theme.palette.success.main} 100%)`,
    boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
    }),
    ...(ownerState.completed && {
    backgroundImage:
    `linear-gradient( 136deg, ${theme.palette.success.main} 0%, ${theme.palette.success.main} 50%, ${theme.palette.success.main} 100%)`,
    }),
}));