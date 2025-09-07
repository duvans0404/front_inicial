import { Routes } from '@angular/router';
import { Getall } from './components/client/getall/getall';
import { Create } from './components/client/create/create';
import { Update } from './components/client/update/update';

export const routes: Routes = [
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
];
