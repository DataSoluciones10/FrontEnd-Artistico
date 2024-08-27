
import { useEffect, useState } from 'react';
import { ErrorMessage, useField } from 'formik';
import { Autocomplete, TextField } from "@mui/material";

import { AutocompleteProps } from '../../../interfaces';





export const AutocompleteRegionCity = ({ label, options=[], handleFunction=null, bloqueo=false, ...props }: AutocompleteProps) => {

    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;

    const [selectedValue, setSelectedValue] = useState<any>(null); 


    useEffect(() => {
        setSelectedValue(props.value);
    }, [props.value, handleFunction]);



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
                autoComplete={false}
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
                getOptionLabel={(option) => option.name}
            />
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>

    )
}



