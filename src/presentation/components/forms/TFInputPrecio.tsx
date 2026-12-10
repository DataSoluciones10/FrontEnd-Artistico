import NumberFormat from 'react-number-format';
import { TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Props {
    field: AnyFieldApi;
    label?: string;
    conPeso?: boolean;
    size?: 'small' | 'medium';
    fullWidth?: boolean;
}

export const TFInputPrecio = ({ field, label, conPeso = true, size = 'small', fullWidth = true }: Props) => {
    
    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;

    return (
        <NumberFormat
            customInput={TextField}
            label={label}
            size={size}
            fullWidth={fullWidth}
            autoComplete="off"
            value={field.state.value ?? ''}
            onValueChange={(values) => field.handleChange(values.value)}
            onBlur={field.handleBlur}
            error={hasError}
            helperText={hasError ? String(field.state.meta.errors[0]) : undefined}
            FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
            isNumericString
            allowNegative={false}
            allowLeadingZeros={false}
            thousandSeparator="."
            decimalSeparator=","
            prefix={conPeso ? '$' : ''}
        />
    );
};
