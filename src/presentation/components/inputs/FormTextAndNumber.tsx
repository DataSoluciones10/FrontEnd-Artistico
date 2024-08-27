
import { ErrorMessage, useField } from 'formik';
import { TextField } from "@mui/material"

import { TextFieldProps } from '../../../interfaces';





export const FormTextAndNumber = ({ label, disabled,  autoComplete="off", ...props }:TextFieldProps ) => {

    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;


    return (
        <>
            <TextField
                disabled={disabled}
                autoComplete={autoComplete}
                error={ !!hasError }
                label={ label } 
                { ...field } 
                { ...props }
                inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
            />
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )


}
