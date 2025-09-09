import { Routes } from '@angular/router';
import { Getall } from './components/client/getall/getall';
import { Create } from './components/client/create/create';
import { Update } from './components/client/update/update';
import { TipoProductoGetall } from './components/tipo-producto/getall/getall';
import { TipoProductoCreate } from './components/tipo-producto/create/create';
import { TipoProductoUpdate } from './components/tipo-producto/update/update';
import { ProductoGetall } from './components/producto/getall/getall';
import { ProductoCreate } from './components/producto/create/create';
import { ProductoUpdate } from './components/producto/update/update';
import { VentaGetall } from './components/venta/getall/getall';
import { VentaCreate } from './components/venta/create/create';
import { VentaUpdate } from './components/venta/update/update';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "/clients",
        pathMatch: "full"
    },
    // Clientes
    {
        path: "clients",
        component: Getall
    },
    {
        path: "clients/new",
        component: Create
    },
    {
        path: "clients/edit/:id",
        component: Update
    },
    // Tipos de Producto
    {
        path: "tipo-productos",
        component: TipoProductoGetall
    },
    {
        path: "tipo-productos/new",
        component: TipoProductoCreate
    },
    {
        path: "tipo-productos/edit/:id",
        component: TipoProductoUpdate
    },
    // Productos
    {
        path: "productos",
        component: ProductoGetall
    },
    {
        path: "productos/new",
        component: ProductoCreate
    },
    {
        path: "productos/edit/:id",
        component: ProductoUpdate
    },
    // Ventas
    {
        path: "ventas",
        component: VentaGetall
    },
    {
        path: "ventas/new",
        component: VentaCreate
    },
    {
        path: "ventas/edit/:id",
        component: VentaUpdate
    },
    {
        path: "**",
        redirectTo: "/clients"
    }
];
