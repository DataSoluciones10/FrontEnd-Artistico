
import { useState } from 'react';
import { ErrorMessage, useField } from 'formik';

import { TextField, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';





export const FormCambioPassword = ({ label, ...props }:any) => {


    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;


    const [showPassword, setShowPassword] = useState(false);


    const handleClickShowPassword = () => { 
        setShowPassword((show) => !show);
    };

    

    const handleMouseDownPassword = (event:any) => {
        event.preventDefault();
    };



    return (

        <>
            <TextField
                type={showPassword ? 'text' : 'password'}
                error={ !!hasError }
                label={ label } 
                { ...field } 
                { ...props }
                fullWidth

                InputProps={{
                    endAdornment:(
                        <InputAdornment position="end">
                            <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                            >
                            { showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    )
                }}
            />
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )
}