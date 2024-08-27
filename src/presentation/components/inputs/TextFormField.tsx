
import React from 'react';
import { ErrorMessage, useField } from 'formik';
import { InputAdornment, TextField } from "@mui/material"

import { TextFieldProps } from '../../../interfaces';
import { iconos } from '../../../data';
import { originalTheme } from '../../../theme';




export const TextFormField = ({ label, disabled, signo=null, start=false, end=false, icono=null, autoComplete="off", ...props }:TextFieldProps ) => {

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
                InputProps={{
                    ...(start)
                    ?   {startAdornment: (
                            <InputAdornment position="start">
                                {React.cloneElement(iconos[icono!], {style:{color: (!!hasError) ? 'red' : originalTheme.palette.primary.main}})}
                            </InputAdornment>
                        )}
                    :   (end) ? {endAdornment: <InputAdornment position="end">{signo}</InputAdornment>} : null
                }}
            />
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )


}
