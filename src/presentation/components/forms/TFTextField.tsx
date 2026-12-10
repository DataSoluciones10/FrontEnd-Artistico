import { TextField } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';

interface Props {
    field: AnyFieldApi;
    label?: string;
    type?: 'text' | 'number' | 'email' | 'password';
    [k: string]: any;
}


const meta = (field: AnyFieldApi) => ({
    error: field.state.meta.isTouched && field.state.meta.errors.length > 0,
    helperText: field.state.meta.isTouched && field.state.meta.errors.length > 0
        ? String(field.state.meta.errors[0])
        : undefined,
});



export const TFTextField = ({ field, size='small', type='text', autoComplete='off', ...props }: Props) => (


    <TextField
        fullWidth
        size={size}
        type={type}
        autoComplete={autoComplete}
        {...props}
        FormHelperTextProps={{ sx: { mx: 0, mt: 0.3 } }}
        {...meta(field)}
        value={field.state.value ?? ''}
        onChange={(e) => field.handleChange(
            type === 'number'
                ? e.target.value === '' ? '' : Number(e.target.value)
                : e.target.value
        )}
        onBlur={field.handleBlur}
    />
);
