
import React from "react";
import { Box, IconButton, Tooltip, alpha, keyframes } from "@mui/material";
import { useTema } from "../../../hooks";


// TODO: pasar a theme/animaciones.ts (`crecer`) cuando se haga ese paso
const crecer = keyframes`
    from { transform: scale(0); }
    to { transform: scale(1); }
`;


interface Props {
    tooltip: string;
    icon: React.ReactElement;
    onClick: () => void;
    variant?: "default" | "danger" | "claro" | "primario";
    mr?: number;
    badge?: number;
}


// Botón cuadrado translúcido para la barra superior (o `claro` en tarjetas); `badge` muestra un contador (carrito, avisos…)
export const BotonNavBar = ({ tooltip, icon, onClick, variant = "default", mr, badge }: Props) => {

    const { theme, secondary, error, primary, pBg, pBorder, blanco, paper, divider, textoOscuro, gris } = useTema();
    const peligro = variant === "danger";
    const claro = variant === "claro";
    const lleno = variant === "primario";
    const conteo = badge && badge > 0 ? (badge > 99 ? "99+" : badge) : null;

    return (
        <Tooltip title={tooltip} placement="bottom"
            slotProps={{ popper: { modifiers: [{ name: "offset", options: { offset: [0, -6] } }] } }}
        >
            <IconButton onClick={onClick} disableRipple
                sx={{ ...(mr !== undefined && { mr }), position: "relative", width: 34, height: 34, borderRadius: "10px", flexShrink: 0,
                    color: "#fff", bgcolor: alpha("#fff", 0.12), border: `1px solid ${alpha("#fff", 0.18)}`, transition: "all 200ms ease",
                    ...(claro && { color: gris, bgcolor: paper, borderColor: divider }),
                    ...(lleno && { color: blanco, bgcolor: primary, borderColor: primary }),
                    "&:hover": peligro
                        ? { bgcolor: alpha(error, 0.14), borderColor: alpha(error, 0.4), color: theme.palette.error.light, transform: "translateY(-1px)" }
                        : claro
                        ? { color: primary, bgcolor: pBg, borderColor: pBorder, transform: "translateY(-1px)" }
                        : lleno
                        ? { bgcolor: theme.palette.primary.dark, borderColor: theme.palette.primary.dark, transform: "translateY(-1px)" }
                        : { bgcolor: alpha("#fff", 0.22), borderColor: alpha("#fff", 0.28), transform: "translateY(-1px)" },
                    "&:active": { transform: "translateY(0)" },
                }}
            >
                {icon}

                {conteo && (
                    <Box component="span" sx={{ position: "absolute", top: -6, right: -6, minWidth: 18, height: 18, px: 0.5, borderRadius: "9px",
                        display: "grid", placeItems: "center", bgcolor: (claro || lleno) ? textoOscuro : secondary, color: "#fff", fontSize: 10.5, fontWeight: 600, lineHeight: 1,
                        boxShadow: `0 0 0 2px ${alpha("#fff", 0.9)}, 0 2px 6px ${alpha("#000", 0.2)}`,
                        animation: `${crecer} 200ms ease`,
                    }}>
                        {conteo}
                    </Box>
                )}
            </IconButton>
        </Tooltip>
    );
};
