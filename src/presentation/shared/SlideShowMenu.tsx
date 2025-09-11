
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Drawer, List, Divider, ListItem, ListItemButton, ListItemIcon, ListItemText, Collapse, Typography, Grid, ListSubheader, Avatar, useMediaQuery } from '@mui/material';
import { DrawerHeader } from '../../theme';
import { KeyboardArrowRight, ExpandMore } from '@mui/icons-material';
import { useAuthStore, useSidebarStore } from '../../store';
import { iconos } from '../../data';

// import { getEnvVariables } from '../../helpers';
// const { VITE_APP_API_URL: url } = getEnvVariables();


export const SlideShowMenu = () => {
  
  
  const navigate = useNavigate();
  const matches = useMediaQuery('(max-width: 600px)');
  const usuario = useAuthStore(state => state.usuario);
  // const menuData = useAuthStore(state => state.menuData);
  const isSidebarOpen = useSidebarStore( state => state.isSidebarOpen );
  const sidebarCerrado = useSidebarStore( state => state.sidebarCerrado );

  const [subMenu, setsubMenu] = useState<string | null>(null);
  const [rutas, setRutas] = useState<string | null>(null);
  const [menu, setMenu] = useState<string | null>(null);

  

  useEffect(() => {
    if (matches) { sidebarCerrado() }
  }, [matches]);



  const handleClick = (valor:any) => {
      const { text, ruta } = valor;
      setsubMenu(subMenu === text ? null : text);
      if( ruta ){
        navigate(`${ruta}`)
      }
  };



  const handleArrowMenu = (valor: string) => {
    if( menu === valor ){
      setMenu(null)
    }else {
      setMenu(valor);
    }
  };



  const handleSubMenu = (menu: string) => {
    setRutas( menu );
    navigate(`/admin/${ menu }`);
  }




const menuData = [
  {
    text: "Dashboard",
    icon: "dashboard",
  },
  {
    text: "Perfil",
    icon: "user",
  },
  {
    text: "Usuarios",
    icon: "usuarios",
    submenus: [
      {
        subtitle: "Admin",
        ruta: "/usuarios/admin",
      },
      {
        subtitle: "Directivos",
        ruta: "/usuarios/directivos",
      },
      {
        subtitle: "Deportistas",
        ruta: "/usuarios/deportistas",
      },
    ],
  },
  {
    text: "Competencias",
    icon: "competencia",
    submenus: [
      {
        subtitle: "Ver todas",
        ruta: "/competencias",
      },
    ],
  },
  {
    text: "Inscripciones",
    icon: "inscripciones",
    submenus: [
      {
        subtitle: "Realizar inscripción",
        ruta: "/inscripciones/nueva",
      },
      {
        subtitle: "Mis inscripciones",
        ruta: "/inscripciones/mias",
      },
    ],
  },
  {
    text: "Resultados",
    icon: "pdf",
  },
];




  return (

      <Drawer variant="persistent" anchor="left" open={ isSidebarOpen }>

        <DrawerHeader sx={{width:'100%', minHeight:'150px', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', textAlign:'center'}}>
              <Grid item sx={{ mt:3 }}>
                {/* { <Avatar src={`${url}/uploads/usuarios/${usuario!.img ?? 'xxxxx'}`} sx={{ width:'140px', height:'140px' }} />} */}
                { <Avatar sx={{ width:'140px', height:'140px' }} />}
              </Grid>
              <Grid item sx={{mb:2, mt:0.7}}>
                  <Typography variant='h5' sx={{color:'white', fontSize:17}}>{ usuario?.nombre }</Typography>
                  <Typography variant='h5' sx={{color:'white', fontSize:12}}>{ usuario?.rol.name }</Typography>
              </Grid>
        </DrawerHeader>
        <Divider sx={{backgroundColor:"gray", mx:2}} />

        <List sx={{background:'#262626', overflowX:'auto', flex:1, pb:3}}>

          <ListSubheader sx={{mt:2, background:'#262626', color:'white'}} disableSticky>GENERAL</ListSubheader>

          {menuData?.map( (item:any) => (
            <div key={ item.text }>
              <ListItem disablePadding>

                <ListItemButton onClick={ () =>{
                    // handleClick(item.text),
                    handleClick(item),
                    handleArrowMenu(item.text)
                }}>
                  <ListItemIcon sx={{color:'white'}}>{iconos[item.icon]}</ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography sx={{ml:-2 }} variant="h5">{item.text}</Typography>
                    }
                  />

                  {(item.submenus) &&
                    <>
                    {(menu === item.text) 
                      ? <ExpandMore sx={{color:'white'}}/> 
                      : <KeyboardArrowRight sx={{color:'white'}}/>
                    }
                    </>
                  }

                </ListItemButton>
              </ListItem>

              {(item.submenus) &&
              <Collapse in={subMenu === item.text} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.submenus.map( (submenu:any) => (
                    <ListItemButton className='lista-drawer' key={submenu.subtitle} 
                        onClick={ () => handleSubMenu(submenu.ruta)}
                    >
                      <ListItemText sx={{ml:4}} primary={ 
                          <Typography variant="h5" 
                            sx={{ color: (rutas === submenu.ruta) ? 'secondary.main' : '' }}
                          >
                            {submenu.subtitle}
                          </Typography> }
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
              }


            </div>
          ))}
        </List>
      </Drawer>

  );
}