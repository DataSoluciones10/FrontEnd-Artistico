
import dayjs from "dayjs";



export const categoriaDeportista = (fecha: Date) => {
    const fechaNacimiento = dayjs(fecha);
    const fechaActual = dayjs();

    return fechaActual.diff(fechaNacimiento, "years");
}







