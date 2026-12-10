import { MenuItem, TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Option { label: string; value: any; }

interface Props {
    field: AnyFieldApi;
    label?: string;
    options?: Option[];
    disabled?: boolean;
    size?: 'small' | 'medium';
    opcionVacia?: boolean;
    noKeyboard?: boolean;
}

export const TFSelect = ({ field, label, options=[], disabled=false, size='small', opcionVacia=false, noKeyboard=false }: Props) => {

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
            inputProps={{ ...(noKeyboard && { inputMode: 'none' }) }}
        >
            {opcionVacia && <MenuItem value=""><em>Seleccionar...</em></MenuItem>}
            {options.map((opt) => (
                <MenuItem key={String(opt.value)} value={opt.value}>
                    {opt.label}
                </MenuItem>
            ))}
        </TextField>
    );
};
