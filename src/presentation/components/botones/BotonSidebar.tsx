
import React from 'react';
import { Box, ListItemButton, Typography, alpha } from '@mui/material';
import { iconos } from '../../../data';


interface Props {
    titulo: string;
    color: string;
    onClick: () => void;
    icono?: keyof typeof iconos;
    subtitulo?: string;
}


// Botón tipo tarjeta para fondos oscuros (sidebar). Hover: ícono sólido + flecha.
export const BotonSidebar = ({ titulo, color, onClick, icono = 'logout', subtitulo }: Props) => (

    <ListItemButton onClick={onClick}
        sx={{ borderRadius: 3, py: 0.7, pl: 1, pr: 1.25, gap: 1.25, transition: 'all 200ms ease',
            border: `1px solid ${alpha(color, 0.22)}`, backgroundColor: alpha(color, 0.06),
            '& .icono-boton, & .flecha-boton': { transition: 'all 200ms ease' },
            '& .flecha-boton': { opacity: 0, transform: 'translateX(-6px)' },
            '&:hover': { backgroundColor: alpha(color, 0.14), borderColor: alpha(color, 0.45), boxShadow: `0 4px 18px ${alpha(color, 0.22)}` },
            '&:hover .icono-boton': { backgroundColor: color, color: '#fff', transform: 'scale(1.05)' },
            '&:hover .flecha-boton': { opacity: 1, transform: 'translateX(0)' },
            '&:active': { transform: 'scale(0.98)' },
        }}
    >
        <Box className="icono-boton" sx={{ width: 32, height: 32, borderRadius: 2.5, display: 'grid', placeItems: 'center',
            backgroundColor: alpha(color, 0.16), color, flexShrink: 0,
        }}>
            {React.cloneElement(iconos[icono], { sx: { fontSize: 17 } })}
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>
                {titulo}
            </Typography>
            {subtitulo && (
                <Typography sx={{ fontSize: 11, color: alpha('#fff', 0.42), lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {subtitulo}
                </Typography>
            )}
        </Box>

        <Box className="flecha-boton" sx={{ display: 'flex', color }}>
            {React.cloneElement(iconos['derecha'], { sx: { fontSize: 18 } })}
        </Box>
    </ListItemButton>
);
