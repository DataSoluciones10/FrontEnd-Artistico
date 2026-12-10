import { Autocomplete, TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Option {
    id?: any;
    name: string;
}

interface Props {
    field: AnyFieldApi;
    label?: string;
    options?: Option[];
    disabled?: boolean;
    size?: 'small' | 'medium';
    onChange?: (option: Option | null) => void;
}

export const TFAutocompleteRegionCity = ({ field, label, options=[], disabled=false, size='small', onChange }: Props) => {
    
    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
    const selectedValue = options.find((opt) => opt.id === field.state.value) ?? null;

    const handleChange = (_: any, newValue: Option | null) => {
        field.handleChange(newValue ? newValue.id : null);
        onChange?.(newValue);
    };

    return (
        <Autocomplete
            disabled={disabled}
            value={selectedValue}
            options={options}
            size={size}
            onChange={handleChange}
            onBlur={field.handleBlur}
            getOptionLabel={(opt) => opt.name}
            isOptionEqualToValue={(a, b) => a.id === b.id}
            renderInput={(params) => (
                <TextField
                    {...params}
                    autoComplete="off"
                    label={label}
                    error={hasError}
                    helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
                    FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
                />
            )}
        />
    );
};
