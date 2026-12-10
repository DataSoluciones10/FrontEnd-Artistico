
import { alpha, lighten, useTheme } from '@mui/material';


// Hook global de colores: usar siempre este en vez de useTheme suelto.
export const useTema = () => {
    const theme = useTheme();
    const p = theme.palette.primary.main;
    const s = theme.palette.secondary.main;
    const d = theme.palette.dark.main;

    return {
        theme,
        primary: p,
        pDark: theme.palette.primary.dark,
        pClaro: lighten(p, 0.35),
        pTexto: theme.palette.primary.contrastText,
        pBorder: alpha(p, 0.25),
        palpha: alpha(p, 0.12),
        pBg: alpha(p, 0.05),
        secondary: s,
        sClaro: lighten(s, 0.3),
        salpha: alpha(s, 0.12),
        sBg: alpha(s, 0.05),

        dark: d,
        darkLight: theme.palette.dark.light,
        dalpha: alpha(d, 0.45),
        divider: theme.palette.divider,
        paper: theme.palette.background.paper,
        textoOscuro: theme.palette.text.primary,
        textoDisabled: theme.palette.text.disabled,
        gris: theme.palette.grey[600],
        blanco: theme.palette.common.white,

        success: theme.palette.success.main,
        error: theme.palette.error.main,
        warning: theme.palette.warning.main,
        errorLigero: alpha(theme.palette.error.main, 0.07),

        disabledAlpha: alpha(theme.palette.text.disabled, 0.07),
    };
};
