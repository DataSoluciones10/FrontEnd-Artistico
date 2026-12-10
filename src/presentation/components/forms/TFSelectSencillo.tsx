import { MenuItem, TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Props {
    field: AnyFieldApi;
    label?: string;
    options?: string[];
    disabled?: boolean;
    size?: 'small' | 'medium';
    opcionVacia?: boolean;
}

export const TFSelectSencillo = ({ field, label, options = [], disabled = false, size = 'small', opcionVacia = false }: Props) => {

    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;

    return (
        <TextField
            select
            fullWidth
            label={label}
            size={size}
            disabled={disabled}
            autoComplete="off"
            value={field.state.value ?? ''}
            onChange={(e) => field.handleChange(e.target.value)}
            onBlur={field.handleBlur}
            error={hasError}
            helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
            FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
        >
            {opcionVacia && <MenuItem value="">Seleccione una opción</MenuItem>}
            {options.map((valor) => (
                <MenuItem key={valor} value={valor === 'NONE' ? '' : valor}>
                    {valor}
                </MenuItem>
            ))}
        </TextField>
    );
};
