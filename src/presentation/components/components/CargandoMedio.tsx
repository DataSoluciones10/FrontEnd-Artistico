
import { Box, Typography, alpha } from "@mui/material"
import { useTema } from "../../../hooks";


interface Props {
    titulo: string;
    color?: any;
}


export const CargandoMedio = ({ titulo, color }: Props) => {

    const { theme, primary, secondary } = useTema();
    const colorTitulo = color || theme.palette.text.primary;

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '100%',
                gap: 2.5,
                minHeight: 0,
                minWidth: 0,
            }}
        >
            {/* Spinner SVG */}
            <Box sx={{ position: 'relative', width: 72, height: 72 }}>

                {/* Halo exterior suave */}
                <Box
                    sx={{
                        position: 'absolute',
                        inset: -8,
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${alpha(primary, 0.08)} 0%, transparent 70%)`,
                        animation: 'haloPulse 2s ease-in-out infinite',
                        '@keyframes haloPulse': {
                            '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
                            '50%':      { opacity: 1,   transform: 'scale(1.08)' },
                        },
                    }}
                />

                <svg
                    width="72"
                    height="72"
                    viewBox="0 0 72 72"
                    style={{ display: 'block' }}
                >
                    {/* Pista fija exterior */}
                    <circle
                        cx="36" cy="36" r="30"
                        fill="none"
                        stroke={alpha(primary, 0.1)}
                        strokeWidth="3"
                    />

                    {/* Arco exterior — primary, sentido horario */}
                    <circle
                        cx="36" cy="36" r="30"
                        fill="none"
                        stroke={primary}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="110 78"
                        transform="rotate(-90 36 36)"
                    >
                        <animateTransform
                            attributeName="transform"
                            type="rotate"
                            from="-90 36 36"
                            to="270 36 36"
                            dur="1.4s"
                            repeatCount="indefinite"
                            calcMode="spline"
                            keySplines="0.4 0 0.2 1"
                        />
                    </circle>

                    {/* Pista fija interior */}
                    <circle
                        cx="36" cy="36" r="19"
                        fill="none"
                        stroke={alpha(secondary, 0.12)}
                        strokeWidth="2.5"
                    />

                    {/* Arco interior — secondary, sentido antihorario */}
                    <circle
                        cx="36" cy="36" r="19"
                        fill="none"
                        stroke={secondary}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="55 64"
                        transform="rotate(90 36 36)"
                    >
                        <animateTransform
                            attributeName="transform"
                            type="rotate"
                            from="90 36 36"
                            to="-270 36 36"
                            dur="1.9s"
                            repeatCount="indefinite"
                            calcMode="spline"
                            keySplines="0.4 0 0.2 1"
                        />
                    </circle>

                    {/* Centro: punto pulsante */}
                    <circle cx="36" cy="36" r="4" fill={primary}>
                        <animate
                            attributeName="r"
                            values="3.5;5;3.5"
                            dur="1.4s"
                            repeatCount="indefinite"
                            calcMode="spline"
                            keySplines="0.4 0 0.2 1;0.4 0 0.2 1"
                        />
                        <animate
                            attributeName="opacity"
                            values="0.6;1;0.6"
                            dur="1.4s"
                            repeatCount="indefinite"
                        />
                    </circle>
                </svg>
            </Box>

            {/* Texto con respiración */}
            <Box sx={{ textAlign: 'center' }}>
                <Typography
                    sx={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: colorTitulo,
                        letterSpacing: '-0.01em',
                        animation: 'textBreathe 2s ease-in-out infinite',
                        '@keyframes textBreathe': {
                            '0%, 100%': { opacity: 0.55 },
                            '50%':      { opacity: 1 },
                        },
                    }}
                >
                    { titulo }
                </Typography>

                {/* Dots animados */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 0.6,
                        mt: 1,
                    }}
                >
                    {[0, 1, 2].map((i) => (
                        <Box
                            key={i}
                            sx={{
                                width: 5,
                                height: 5,
                                borderRadius: '50%',
                                background: primary,
                                animation: 'dotBounce 1.2s ease-in-out infinite',
                                animationDelay: `${i * 0.18}s`,
                                '@keyframes dotBounce': {
                                    '0%, 80%, 100%': { opacity: 0.2, transform: 'scale(0.8)' },
                                    '40%':            { opacity: 1,   transform: 'scale(1.2)' },
                                },
                            }}
                        />
                    ))}
                </Box>
            </Box>
        </Box>
    );
};
