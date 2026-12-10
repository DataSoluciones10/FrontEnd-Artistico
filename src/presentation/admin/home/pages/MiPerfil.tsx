
import React from 'react';
import { Box, Card, Typography, alpha } from '@mui/material';
import { iconos } from '../../../../data';
import { getEnvVariables } from '../../../../helpers';
import { useTema } from '../../../../hooks';
import { useAuthStore } from '../../../../store';
import { HeroPerfil } from '../../../components';
import { CambiarPassword, FormularioUser } from '../components';

const { VITE_APP_API_URL: url } = getEnvVariables();


// ── Estilo de tarjeta reutilizable ───────────────────────────────────────────
const CARD_SX = {
    border: (t: any) => `1px solid ${alpha(t.palette.divider, 0.7)}`,
    borderRadius: '20px',
    boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
    overflow: 'hidden',
};


interface TarjetaProps { icono: string; titulo: string; color: string; children: React.ReactNode }

const TarjetaSeccion = ({ icono, titulo, color, children }: TarjetaProps) => (
    <Card elevation={0} sx={CARD_SX}>
        <Box sx={{ height: 4, background: `linear-gradient(90deg, ${color}, ${alpha(color, 0.35)})` }} />
        <Box sx={{ px: { xs: 2.5, sm: 3 }, py: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <Box sx={{ p: 0.9, borderRadius: '10px', display: 'flex', bgcolor: alpha(color, 0.1), color }}>
                    {React.cloneElement(iconos[icono], { sx: { fontSize: 18 } })}
                </Box>
                <Typography sx={{ fontWeight: 700, fontSize: '0.95rem' }}>{titulo}</Typography>
            </Box>
            {children}
        </Box>
    </Card>
);




// ── Page ─────────────────────────────────────────────────────────────────────
export const MiPerfil = () => {

    const { primary, error } = useTema();
    const usuario = useAuthStore(s => s.usuario);
    const startActualizarFoto = useAuthStore(s => s.startActualizarFoto);
    const avatarUrl = usuario?.img ? `${url}/uploads/usuarios/${usuario.img}` : undefined;


    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', minHeight: 0, overflowX: 'hidden' }}>

            {/* ══ HERO ═══════════════════════════════════════════════════════════ */}
            <Box sx={{ flexShrink: 0, px: { xs: 2, sm: 3 }, pt: 3 }}>
                <HeroPerfil
                    nombre={usuario?.nombre ?? ''}
                    rolNombre={usuario?.rol?.name}
                    correo={usuario?.correo}
                    avatarUrl={avatarUrl}
                    onFotoChange={startActualizarFoto}
                />
            </Box>


            {/* ══ FORMULARIOS ════════════════════════════════════════════════════ */}
            <Box sx={{ px: { xs: 2, sm: 3 }, py: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'flex-start', gap: 3 }}>

                    {/* ── Datos personales · 65% ───────────────────────────────── */}
                    <Box sx={{ flex: 7, minWidth: 0, width: { xs: '100%', md: 'auto' } }}>
                        <TarjetaSeccion icono="profile" titulo="Datos personales" color={primary}>
                            <FormularioUser />
                        </TarjetaSeccion>
                    </Box>

                    {/* ── Cambiar contraseña · 35% ─────────────────────────────── */}
                    <Box sx={{ flex: 3, minWidth: 0, width: { xs: '100%', md: 'auto' } }}>
                        <TarjetaSeccion icono="password" titulo="Cambiar contraseña" color={error}>
                            <CambiarPassword />
                        </TarjetaSeccion>
                    </Box>

                </Box>
            </Box>
        </Box>
    );
};
