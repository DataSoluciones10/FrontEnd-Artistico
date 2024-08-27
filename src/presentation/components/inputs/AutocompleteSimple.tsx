
import { useEffect, useState } from 'react';
import { ErrorMessage, useField } from 'formik';
import { Autocomplete, TextField } from "@mui/material";

import { AutocompleteProps } from '../../../interfaces';





export const AutocompleteSimple = ({ label, options=[], bloqueo=false, handleFunction=null, ...props }: AutocompleteProps) => {

    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;


    const [selectedValue, setSelectedValue] = useState<any>(null); 

    useEffect(() => {
        setSelectedValue(props.value);
    }, [props.value]);



    const handleChange = (newValue: any) => {
        setSelectedValue(newValue.valor)
        field.onChange({ target: {
            name: props.name, value: newValue ? newValue : '' 
        }});

        if( handleFunction ){
            handleFunction(newValue ? newValue : null);
        }
    }



    return (
        <>
            <Autocomplete
                disabled={bloqueo} 
                value={ options.find(valor => valor == selectedValue) || null}
                options={ options }
                onChange={ (_, newValue) => handleChange(newValue)}
                renderInput={(params) => <TextField
                    {...params} 
                    label={ label }  
                    error={ !!hasError }
                    { ...field } 
                    { ...props }
                    autoComplete="off"
                />}
                getOptionLabel={(option: any) => option }
            />
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )
}





