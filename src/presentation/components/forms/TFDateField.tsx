import { DatePicker, DateView, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { AnyFieldApi } from '@tanstack/react-form';
import dayjs from 'dayjs';

interface Props {
    field: AnyFieldApi;
    label?: string;
    disabled?: boolean;
    size?: 'small' | 'medium';
    mesAnio?: boolean; // solo elegir mes y año
}

// Fecha (Date) para TanStack Form. TODO: pasar a hora Colombia con config/Dayjs cuando se haga ese paso.
export const TFDateField = ({ field, label, disabled=false, size='small', mesAnio=false }: Props) => {

    const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
    const views: DateView[] | undefined = mesAnio ? ['month', 'year'] : undefined;

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                label={label}
                disabled={disabled}
                views={views}
                value={field.state.value ? dayjs(field.state.value) : null}
                onChange={(newValue: any) => field.handleChange(newValue ? newValue.toDate() : null)}
                onClose={field.handleBlur}
                slotProps={{
                    openPickerButton: { color: hasError ? 'error' : 'default' },
                    textField: {
                        size,
                        fullWidth: true,
                        error: hasError,
                        helperText: hasError ? String(field.state.meta.errors[0]) : undefined,
                        FormHelperTextProps: { sx: { mx: 0, mt: 0.3 } },
                        onBlur: field.handleBlur,
                    },
                }}
            />
        </LocalizationProvider>
    );
};
