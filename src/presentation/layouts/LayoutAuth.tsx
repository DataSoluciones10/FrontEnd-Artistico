
import { Box, Typography } from '@mui/material';
import { RecordsTexto } from '../components';
import { originalTheme } from '../../theme';

interface LayoutAuthProps {
    children: React.ReactNode;
    subtitle?: string;
}

const GRADIENT = 'linear-gradient(155deg, #5B2C83 0%, #9B6FB5 55%, #F08080 100%)';
const DARK = '#1E1B2E';

const features = [
    'Gestión de clubes y deportistas',
    'Competencias y puntuaciones en tiempo real',
    'Reportes y resultados en PDF',
];

const darkBox = {
    backgroundColor: `${DARK}70`,
    border: '1px solid rgba(255,255,255,0.12)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
};


export const LayoutAuth = ({ children, subtitle = '' }: LayoutAuthProps) => {

    return (
        <Box sx={{ display: 'flex', minHeight: '100dvh' }}>

            {/* ══ PANEL IZQUIERDO — solo desktop ══ */}
            <Box sx={{
                display: { xs: 'none', md: 'flex' },
                flex: '0 0 42%',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: GRADIENT,
                px: 5,
                py: 8,
                position: 'relative',
                overflow: 'hidden',
            }}>
                <Box sx={{ position: 'absolute', top: -90, right: -90, width: 340, height: 340, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
                <Box sx={{ position: 'absolute', bottom: -70, left: -70, width: 280, height: 280, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
                <Box sx={{ position: 'absolute', top: '42%', right: -35, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />

                {/* Logo desktop — blend sobre gradiente */}
                <Box sx={{ mb:3, zIndex:1, '& img':{ maxWidth:'200px', height:'auto', display:'block', mixBlendMode:'multiply' }}}>
                    <RecordsTexto />
                </Box>

                {/* Titular + descripción */}
                <Box sx={{ textAlign: 'center', mb: 4, zIndex: 1 }}>
                    <Typography sx={{
                        color: 'white',
                        fontSize: { md: '1.1rem', lg: '1.25rem' },
                        fontWeight: 700,
                        lineHeight: 1.35,
                        letterSpacing: '-0.3px',
                        mb: 0.6,
                    }}>
                        Patinaje Artístico
                    </Typography>
                    <Typography sx={{
                        color: 'rgba(255,255,255,0.72)',
                        fontSize: '0.82rem',
                        lineHeight: 1.2,
                        maxWidth: 300,
                        mx: 'auto',
                    }}>
                        Administra deportistas, clubes, competencias y resultados desde un solo lugar.
                    </Typography>
                </Box>

                {/* Feature pills */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, zIndex: 1, width: '100%', maxWidth: 290 }}>
                    {features.map((label) => (
                        <Box key={label} sx={{
                            display: 'flex', alignItems: 'center', gap: 1.2,
                            ...darkBox, borderRadius: '10px', px: 2, py: 1,
                        }}>
                            <Box sx={{ width: 7, height: 7, borderRadius: '50%', background: originalTheme.palette.secondary.main, flexShrink: 0 }} />
                            <Typography sx={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.80rem', fontWeight: 500 }}>
                                {label}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>

            {/* ══ PANEL DERECHO — formulario ══ */}
            <Box sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: { xs: GRADIENT, md: '#F2F5FA' },
                height: { xs: '100dvh', md: 'auto' },
                minHeight: { xs: 'unset', md: '100vh' },
                overflowY: 'auto',
                px: { xs: 3, sm: 4 },
                py: { xs: 4, md: 6 },
            }}>

                {/* Card flotante centrada */}
                <Box sx={{
                    width: '100%',
                    maxWidth: { xs: '100%', sm: 440 },
                    backgroundColor: 'white',
                    borderRadius: { xs: '24px', sm: '20px' },
                    boxShadow: {
                        xs: '0 8px 48px rgba(0,0,0,0.22)',
                        md: '0 2px 24px rgba(0,0,0,0.08)',
                    },
                    px: { xs:3, sm:4.5 },
                    pt: { xs:3.5, sm:4 },
                    pb: { xs:3.5, sm:3 },
                }}>

                    {/* Logo dentro de la card — solo mobile */}
                    <Box sx={{ display: {xs:'flex', md:'none'}, justifyContent:'center', mb:2,
                        '& img': {maxWidth:'130px !important', height:'auto', display:'block'},
                    }}>
                        <RecordsTexto />
                    </Box>

                    <Typography sx={{
                        fontSize: { xs: '1.25rem', sm: '1.4rem' },
                        fontWeight: 700,
                        color: DARK,
                        letterSpacing: '-0.4px',
                        mb: 0.4,
                        textAlign: { xs: 'center', sm: 'left' },
                    }}>
                        {subtitle}
                    </Typography>
                    <Typography variant="body2" sx={{
                        color: 'text.secondary',
                        mb: { xs: 2.5, sm: 3 },
                        fontSize: '0.8rem',
                        textAlign: { xs: 'center', sm: 'left' },
                    }}>
                        Plataforma de gestión deportiva
                    </Typography>

                    {children}
                </Box>

            </Box>
        </Box>
    );
};
