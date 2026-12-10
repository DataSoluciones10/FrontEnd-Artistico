import { Autocomplete, TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Props {
    field: AnyFieldApi;
    label?: string;
    options?: string[];
    disabled?: boolean;
    size?: 'small' | 'medium';
    freeSolo?: boolean;
    noKeyboard?: boolean;  // default true — deshabilita escritura manual
    onChange?: (value: string | null) => void;
}

export const TFAutocompleteSimple = ({ field, label, options=[], disabled=false, size='small', freeSolo=false, noKeyboard=false, onChange }:Props) => {
    
    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;

    const handleChange = (newValue: string | null) => {
        field.handleChange(newValue ?? '');
        onChange?.(newValue ?? null);
    };

    return (
        <Autocomplete
            disabled={disabled}
            freeSolo={freeSolo}
            size={size}
            value={freeSolo ? field.state.value : (options.find((opt) => opt === field.state.value) ?? null)}
            options={options}
            onChange={(_, newValue) => handleChange(newValue as string | null)}
            onInputChange={freeSolo ? (_, newValue) => handleChange(newValue) : undefined}
            getOptionLabel={(option) => option}
            onBlur={field.handleBlur}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    autoComplete="off"
                    error={hasError}
                    helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
                    FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
                    inputProps={{ ...params.inputProps, ...(noKeyboard && { readOnly: true }) }}
                />
            )}
        />
    );
};
