
import { TextField } from '@mui/material';
import { ErrorMessage, useField } from 'formik';
import InputMask from 'react-input-mask';




export const InputCronometro = ({ disabled, label, ...props }: any) => {

    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;



    return (



        <>
            <InputMask
                // className={ !!hasError ? 'cronometro-error' : 'cronometro-normal' }
                disabled={disabled}
                autoComplete="on"
                mask="99:99:999"
                maskChar="0"
                {...field}
                {...props}
            >
                {(inputProps: any) => (
                    <TextField
                        type='text'
                        {...inputProps}
                        fullWidth
                        label={label}
                        placeholder="99:99:999"
                        error={!!hasError}
                        inputProps={{ inputMode: 'numeric' }}
                    />
                )}
            </InputMask>
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>

    )

}
