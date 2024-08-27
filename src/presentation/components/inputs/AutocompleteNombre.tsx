
import { useEffect, useState } from 'react';
import { ErrorMessage, useField } from 'formik';
import { Autocomplete, TextField } from "@mui/material";

import { AutocompleteProps } from '../../../interfaces';





export const AutocompleteNombre = ({ label, options=[], bloqueo=false, handleFunction=null, ...props }: AutocompleteProps) => {

    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;


    const [selectedValue, setSelectedValue] = useState<any>(null); 


    useEffect(() => {
        setSelectedValue(props.value);
    }, [props.value]);



    
    const handleChange = (newValue: any) => {
        setSelectedValue(newValue.id);
        field.onChange({ target: { name: props.name, value: newValue ? newValue.id : '' } });

        if( handleFunction ){
            handleFunction(newValue ? newValue : null);
        }
    }



    return (
        <>
            <Autocomplete
                disabled={bloqueo} 
                value={ options.find(valor => valor.id == selectedValue) || null}
                options={ options }
                onChange={ (_, newValue) => handleChange(newValue)}
                renderInput={(params) => <TextField
                    autoComplete="off"
                    {...params} 
                    label={ label }  
                    error={ !!hasError }
                    { ...field } 
                    { ...props }
                />}
                getOptionLabel={(option: any) => option.nombre }
            />
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )
}





