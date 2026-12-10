import { Autocomplete, TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Props {
    field: AnyFieldApi;
    label?: string;
    options?: { id: any; nombre: string }[];
    valueKey?: 'id' | 'nombre';
    disabled?: boolean;
    size?: 'small' | 'medium';
    onChange?: (value: any[]) => void;
    sinTeclado?: boolean; // en móvil no abre el teclado (solo elegir de la lista)
}

export const TFAutocompleteMultiple = ({
    field,
    label,
    options = [],
    valueKey = 'id',
    disabled = false,
    size = 'small',
    onChange,
    sinTeclado = false,
}: Props) => {


    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
    const selected = options.filter((opt) => (field.state.value || []).includes(opt[valueKey]));

    const handleChange = (_: any, newValue: { id: any; nombre: string }[]) => {
        const mapped = newValue.map((item) => item[valueKey]);
        field.handleChange(mapped);
        onChange?.(mapped);
    };

    return (
        <Autocomplete
            multiple
            options={options}
            value={selected}
            getOptionLabel={(opt) => opt.nombre}
            isOptionEqualToValue={(option, value) => option[valueKey] === value[valueKey]}
            onChange={handleChange}
            onBlur={field.handleBlur}
            disableCloseOnSelect
            disabled={disabled}
            size={size}
            renderInput={(params) => (
                <TextField
                    {...params}
                    inputProps={{ ...params.inputProps, ...(sinTeclado && { inputMode:'none' }) }}
                    autoComplete="off"
                    label={label}
                    size={size}
                    error={hasError}
                    helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
                    FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
                />
            )}
        />
    );
};
