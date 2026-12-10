
import { keyframes } from '@mui/material/styles';



// ─── Entradas (una vez) ───────────────────────────────────────────────────────
export const aparecer = keyframes`
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: none; }
`;

export const bajar = keyframes`
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: none; }
`;

export const deslizar = keyframes`
    from { opacity: 0; transform: translateX(-16px); }
    to { opacity: 1; transform: none; }
`;

export const pop = keyframes`
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
`;

// Rebote sin fade (badges, números revelados)
export const crecer = keyframes`
    from { transform: scale(0.6); }
    to { transform: scale(1); }
`;

// Barras de progreso: crecen desde la izquierda (usar con transformOrigin:'left')
export const expandir = keyframes`
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
`;

// Anillos SVG: dibuja el trazo (el <circle> debe tener pathLength="100")
export const trazar = keyframes`
    from { stroke-dashoffset: 100; }
`;

// ─── Bucles (infinite)────────────────────────────────────────────────────────
export const pulso = keyframes`
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.85); }
`;

export const girar = keyframes`
    to { transform: rotate(360deg); }
`;

// Para elementos centrados con translate(-50%, -50%)
export const girarCentrado = keyframes`
    to { transform: translate(-50%, -50%) rotate(360deg); }
`;

export const flotar = keyframes`
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-7px); }
`;

// Línea que se estira y se apaga (usar con transformOrigin:'left')
export const pulsoLinea = keyframes`
    0%, 100% { opacity: 0.35; transform: scaleX(0.45); }
    50% { opacity: 1; transform: scaleX(1); }
`;


// Partícula que sube y se apaga
export const ascender = keyframes`
    0% { transform: translateY(0); opacity: 0; }
    20% { opacity: 1; }
    100% { transform: translateY(-150px); opacity: 0; }
`;


/**
 * Atajo para entradas con cascada.
 * `both` mantiene oculto el elemento durante el delay y visible al terminar.
 */
export const animEntrada = (anim = aparecer, delay = 0, ms = 400) => `${anim} ${ms}ms ease ${delay}ms both`;
