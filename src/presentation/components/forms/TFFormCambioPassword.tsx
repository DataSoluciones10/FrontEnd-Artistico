import { useState } from 'react';
import { IconButton, InputAdornment, TextField } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Props {
    field: AnyFieldApi;
    label?: string;
    placeholder?: string;
    size?: 'small' | 'medium';
}

// Contraseña con botón para mostrar/ocultar.
export const TFFormCambioPassword = ({ field, label, placeholder, size='small' }: Props) => {

    const [showPassword, setShowPassword] = useState(false);
    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;

    return (
        <TextField
            type={showPassword ? 'text' : 'password'}
            label={label}
            placeholder={placeholder}
            size={size}
            fullWidth
            autoComplete="off"
            value={field.state.value ?? ''}
            onChange={(e) => field.handleChange(e.target.value)}
            onBlur={field.handleBlur}
            error={hasError}
            helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
            FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
            InputProps={{
                endAdornment: (
                    <InputAdornment position="end">
                        <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => setShowPassword((v) => !v)}
                            onMouseDown={(e) => e.preventDefault()}
                            edge="end"
                        >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                    </InputAdornment>
                ),
            }}
        />
    );
};
