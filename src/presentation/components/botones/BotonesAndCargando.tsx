import React from 'react';
import { Typography, alpha } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { iconos } from '../../../data';
import { originalTheme } from '../../../theme';


type PaletteColor = 'primary' | 'secondary' | 'error' | 'success' | 'warning' | 'info';

interface Props {
    cargando: boolean;
    titulo: string;
    titulo2: string;
    icon1: string;
    icon2: string;
    handleSubmit?: () => void;
    esSubmit?: boolean;
    radius?: number;
    pay?: number;
    items?: number;
    color?: PaletteColor;
    disabled?: boolean;
    variant?: 'contained' | 'outlined' | 'text';
}


// Botón con degradado y estado de carga (copia de SARA-PATIN).
export const BotonesAndCargando = ({ cargando, titulo, titulo2, icon1, icon2, handleSubmit, esSubmit,
    radius=12, pay=1.5, items, color='primary', disabled, variant='contained' }: Props) => {

    const palette = originalTheme.palette[color];
    const gradient = `linear-gradient(135deg, ${palette.light} 0%, ${palette.main} 50%, ${palette.dark} 100%)`;

    const label = (
        <>
            <span style={{ lineHeight: 1.2 }}>{cargando ? titulo2 : titulo}</span>
            {!cargando && items !== undefined &&
                <Typography component="span" sx={{ fontSize: 16, fontWeight: 700, ml: 0.6 }}>
                    ({items})
                </Typography>
            }
        </>
    );

    const icon = React.cloneElement(iconos[cargando ? icon2 : icon1], { fontSize: 'small' });

    return (
        <LoadingButton
            fullWidth
            variant={variant}
            loading={cargando}
            loadingPosition="start"
            startIcon={icon}
            disabled={disabled}
            {...(esSubmit ? { type: 'submit' } : { onClick: handleSubmit })}
            sx={{
                borderRadius: `${radius}px`,
                py: pay,
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
                textTransform: 'none',
                background: gradient,
                color: '#fff',
                transition: 'all 0.2s ease',
                '&:hover': {
                    background: `linear-gradient(135deg, ${palette.main} 0%, ${palette.dark} 100%)`,
                    boxShadow: `0 6px 20px ${alpha(palette.main, 0.4)}`,
                    transform: 'translateY(-1px)',
                },
                '&:active': { transform: 'translateY(0)' },
                '&.Mui-disabled': {
                    background: cargando ? gradient : originalTheme.palette.action.disabledBackground,
                    opacity: cargando ? 0.7 : 1,
                    boxShadow: 'none',
                    color: cargando ? '#fff' : undefined,
                },
            }}
        >
            {label}
        </LoadingButton>
    );
};
