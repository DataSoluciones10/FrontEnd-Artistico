
import type { SxProps, Theme } from "@mui/material";


/**
 * Scroll fino — fondos oscuros.
 * Uso en sx prop:  sx={{ ...scrollThinDarkSx }}
 */
export const scrollThinDarkSx: SxProps<Theme> = {
    scrollbarWidth: 'thin',
    scrollbarColor: 'rgba(255,255,255,0.15) transparent',
    '&::-webkit-scrollbar': { width: 5 },
    '&::-webkit-scrollbar-track': { background: 'transparent' },
    '&::-webkit-scrollbar-thumb': { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10 },
    '&::-webkit-scrollbar-thumb:hover': { backgroundColor: 'rgba(255,255,255,0.3)' },
};
