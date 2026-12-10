import React from 'react';
import { InputAdornment } from '@mui/material';
import { AnyFieldApi } from '@tanstack/react-form';
import { iconos } from '../../../data';
import { originalTheme } from '../../../theme';
import { TFTextField } from './TFTextField';

interface Props {
    field: AnyFieldApi;
    label?: string;
    type?: 'text' | 'number' | 'email' | 'password';
    icono?: keyof typeof iconos;
    signo?: string; // texto al final (ej. "Kg") en vez de icono
    position?: 'start' | 'end';
    [k: string]: any;
}

// TextField con icono o signo como adorno.
export const TFTextFieldIcon = ({ field, icono, signo, position='start', type='text', ...props }: Props) => {

    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
    const { error, primary } = originalTheme.palette;

    const adornment = (
        <InputAdornment position={position}>
            {icono
                ? React.cloneElement(iconos[icono as string], { style: { color: hasError ? error.main : primary.main } })
                : signo}
        </InputAdornment>
    );

    return (
        <TFTextField
            field={field}
            type={type}
            InputProps={{ [`${position}Adornment`]: adornment }}
            {...props}
        />
    );
};
