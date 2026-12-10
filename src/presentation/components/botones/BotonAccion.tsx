
import React from "react";
import { IconButton, Tooltip, alpha } from "@mui/material";
import { useTema } from "../../../hooks";


// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
    icon:       React.ReactElement;
    onClick:    () => void;
    tooltip?:   string;
    disabled?:  boolean;
    variant?:   'default' | 'ghost';
}


// ─── Component ────────────────────────────────────────────────────────────────

export const BotonAccion = ({ icon, onClick, tooltip="", disabled, variant='default' }: Props) => {

    const { secondary } = useTema();
    const isGhost = variant === 'ghost';

    const sxDefault = {
        bgcolor:  "secondary.main",
        color:    "#fff",
        "&:hover": {
            bgcolor:   "secondary.dark",
            boxShadow: `0 4px 12px ${alpha(secondary, 0.3)}`,
        },
        "&:active": {
            transform: "translateY(0)",
        },
        "&.Mui-disabled": {
            bgcolor: alpha(secondary, 0.35),
            color:   "#fff",
        },
    };

    const sxGhost = {
        bgcolor:     "action.hover",
        color:       "text.secondary",
        border:      "1px solid",
        borderColor: "divider",
        "&:hover": {
            bgcolor:     "error.main",
            borderColor: "error.main",
            color:       "#fff",
        },
        "&:active": {
            transform:  "scale(0.93)",
            transition: "transform 80ms ease",
        },
        "&.Mui-disabled": { opacity: 0.4 },
    };

    return (
        <Tooltip
            title={tooltip}
            placement="bottom"
            disableInteractive
            slotProps={{ popper: { modifiers: [{ name: "offset", options: { offset: [0, -6] } }] } }}
        >
            <span style={{ display: 'inline-flex' }}>
                <IconButton
                    onClick={onClick}
                    disabled={disabled}
                    disableRipple
                    sx={{
                        width:        { xs: 32, sm: 36 },
                        height:       { xs: 32, sm: 36 },
                        borderRadius: "10px",
                        flexShrink:   0,
                        transition:   "all 180ms ease",
                        ...(isGhost ? sxGhost : sxDefault),
                    }}
                >
                    {icon}
                </IconButton>
            </span>
        </Tooltip>
    );
};
