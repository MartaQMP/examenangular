import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Compras } from './components/compras/compras';
import { Marcas } from './components/marcas/marcas';
import { Realizarcompra } from './components/realizarcompra/realizarcompra';
import { InicioSesion } from './components/login/login';
import { PerfilUsuario } from './components/perfil/perfil';

export const routes: Routes = [
    { path: "", component: Home },
    { path: "login", component: InicioSesion },
    { path: "perfil", component: PerfilUsuario },
    { path: "compras", component: Compras },
    { path: "marca/:marca", component: Marcas },
    { path: "realizarcompra", component: Realizarcompra },
];
