

import type { SxProps, Theme } from "@mui/material";


// ─────────────────────────────────────────────────────────────────────────────
// Estilos compartidos entre DisenioEntidad y DisenioDespliegue
// ─────────────────────────────────────────────────────────────────────────────
export const layoutStyles: Record<string, SxProps<Theme>> = {
    root: {
        display:       "flex",
        flexDirection: "column",
        width:         "100%",
        height:        "100%",
        bgcolor:       "#fff",
        overflowY:     "auto",
        overflowX:     "hidden",
        minHeight:     0,
        px:            { xs: 2, sm: 3 },
        pt:            { xs: 1.5, sm: 2 },
        pb:            { xs: 2, sm: 2.5 },
    },
    headerRow: {
        display:    "flex",
        alignItems: "center",
        flexShrink: 0,
        mb:         0.75,
    },
    title: {
        fontWeight:    700,
        fontSize:      { xs: "0.95rem", sm: "1.05rem", md: "1.15rem" },
        letterSpacing: "-0.02em",
        lineHeight:    1.2,
        color:         "dark.main",
    },
    subtitleRow: {
        display:    "flex",
        alignItems: "center",
        gap:        0.75,
        flexShrink: 0,
    },
    subtitleDot: {
        width:        6,
        height:       6,
        borderRadius: "50%",
        flexShrink:   0,
        bgcolor:      "secondary.main",
    },
    subtitleText: {
        fontSize:      { xs: "0.72rem", sm: "0.78rem" },
        color:         "text.secondary",
        fontWeight:    400,
        letterSpacing: "0.005em",
        lineHeight:    1,
    },
    content: {
        flex:          1,
        display:       "flex",
        flexDirection: "column",
        mt:            1,
    },
};
