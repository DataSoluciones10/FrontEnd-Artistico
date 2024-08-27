

import { iconos } from "./iconos-data";




export const menuData = [
    {
      text: 'Usuarios',
      icon: iconos['people'],
      submenus: [
        {subtitle: 'Todos Usuarios', ruta: 'user/all'},
        {subtitle: 'Todos Deportistas', ruta: 'deportistas/all'},
        {subtitle: 'Todos Clubes', ruta: 'clubes/list'},
      ],
    },
    {
      text: 'Mi Club',
      icon: iconos['store'],
      submenus: [
        {subtitle: 'Mis Organizaciones', ruta: 'club/miclub'},
        {subtitle: 'Mis Profesores', ruta: 'profesores/list'},
        {subtitle: 'Mis Deportistas', ruta: 'deportistas/list'},
      ],
    },
    {
      text: 'Competencias',
      icon: iconos['competencia'],
      submenus: [
        {subtitle: 'Mis Competencias', ruta: 'competencia/miss'},
        {subtitle: 'Mis Arbitros', ruta: 'arbitros/all'},
      ],
    },
    {
      text: 'Toma de Tiempos',
      icon: iconos['tiempo'],
      submenus: [
        {subtitle: 'Tomar Tiempos', ruta: 'tomar/tiempos'},
      ],
    },
    {
      text: 'Inscripciones',
      icon: iconos['inscripcion'],
      submenus: [
        {subtitle: 'Realizar Inscripción', ruta: 'inscripcion/realizar'},
        {subtitle: 'Mis Inscripciónes', ruta: 'inscripcion/misins'},
      ],
    },
    {
      text: 'Configuración',
      icon: iconos['setting2'],
      submenus: [
        {subtitle: 'Settings', ruta: 'setting/global'},
        {subtitle: 'Usuarios Exel', ruta: 'user/exel'},

      ],
    },
    {
      text: 'Sistema',
      icon: iconos['sistema'],
      submenus: [
        {subtitle: 'Roles', ruta: 'rol/list'},
        {subtitle: 'Ciudades', ruta: 'rol/list'},
      ],
    },
  ];


  

  
  