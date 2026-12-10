import { TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';
import { IMaskInput } from 'react-imask';
import { forwardRef } from 'react';

interface MaskedProps {
    onValueChange: (value: string) => void;
    mask: string;
    maskChar?: string;
}

const MaskedInput = forwardRef<HTMLInputElement, MaskedProps>(function MaskedInput(props, ref) {
    const { onValueChange, mask, maskChar = '0', ...other } = props;
    return (
        <IMaskInput
            {...other}
            mask={mask}
            definitions={{ '9': /[0-9]/ }}
            lazy={true}
            placeholderChar={maskChar}
            inputRef={ref}
            onAccept={(value: any) => onValueChange(value)}
            overwrite
        />
    );
});


interface Props {
    field: AnyFieldApi;
    label?: string;
    mascara: string;
    disabled?: boolean;
    size?: 'small' | 'medium';
    placeholder?: string;
}

export const TFInputCronometro = ({ field, label, mascara, disabled=false, size='medium', placeholder }: Props) => {
    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;

    return (
        <TextField
            type="text"
            fullWidth
            label={label}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete="off"
            error={hasError}
            helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
            FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
            size={size}
            name={field.name}
            value={field.state.value || ''}
            onBlur={field.handleBlur}
            InputProps={{
                inputComponent: MaskedInput as any,
                inputProps: {
                    mask: mascara,
                    maskChar: '0',
                    onValueChange: field.handleChange,
                    inputMode: 'numeric',
                },
            }}
        />
    );
};
