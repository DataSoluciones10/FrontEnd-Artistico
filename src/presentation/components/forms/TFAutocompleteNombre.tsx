import { Autocomplete, Box, TextField, Typography } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Option {
    id?: any;
    _id?: any;
    nombre: string;
    disabled?: boolean;
    detalle?: string;
}

interface Props {
    field: AnyFieldApi;
    label?: string;
    placeholder?: string;
    options?: Option[];
    disabled?: boolean;
    size?: 'small' | 'medium';
    noKeyboard?: boolean;
    onChange?: (option: Option | null) => void;
}

export const TFAutocompleteNombre = ({ field, label, placeholder, options=[], disabled=false, size='small', noKeyboard=false, onChange }:Props) => {

    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
    const selectedValue = options.find((opt) => (opt.id || opt._id) === field.state.value) ?? null;

    const handleChange = (_: any, newValue: Option | null) => {
        field.handleChange(newValue ? (newValue.id || newValue._id) : null);
        onChange?.(newValue);
    };

    return (
        <Autocomplete
            disabled={disabled}
            size={size}
            value={selectedValue}
            options={options}
            onChange={handleChange}
            onBlur={field.handleBlur}
            getOptionLabel={(opt) => opt.nombre}
            getOptionDisabled={(opt) => !!opt.disabled}
            renderOption={(props, option) => (
                <li {...props} key={option.id || option._id}>
                    <Box sx={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', gap:1 }}>
                        {option.nombre}
                        {option.detalle && <Typography sx={{ fontSize:11, color:'text.secondary', flexShrink:0 }}>{option.detalle}</Typography>}
                    </Box>
                </li>
            )}
            isOptionEqualToValue={(a, b) => (a.id || a._id) === (b.id || b._id)}
            renderInput={(params) => (
                <TextField
                    {...params}
                    autoComplete="off"
                    label={label}
                    placeholder={placeholder}
                    error={hasError}
                    helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
                    FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
                    inputProps={{ ...params.inputProps, ...(noKeyboard && { readOnly: true }) }}
                />
            )}
        />
    );
};
