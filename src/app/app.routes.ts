import { Routes } from '@angular/router';
import { LoginComponent } from './Pages/login/login.component';
import { LayoutComponent } from './Pages/layout/layout.component';
import { DashboardComponent } from './Pages/dashboard/dashboard.component';
import { EmployeeComponent } from './Pages/employee/employee.component';

export const routes: Routes = [

    {
       path: '',
        loadChildren: () => import('./Pages/login/login/login-routing.module').then(m => m.LoginRoutingModule)
    },
    {
       path: 'layout',
        loadChildren: () => import('./Pages/layout/layout/layout-routing.module').then(m => m.LayoutRoutingModule)
    } 
    // ,{
    //             path:'employee',
    //             component : EmployeeComponent
    //         }
   
    // {
    //     path : '',
    //     redirectTo : 'login',
    //     pathMatch : 'full'
    // },
    // {
    //     path:'login',
    //     component : LoginComponent
    // },
    // {
    //     path:'',
    //     component : LayoutComponent,
    //     children:[
    //         {
    //             path:'dashboard',
    //             component : DashboardComponent
    //         },
    //         {
    //             path:'employee',
    //             component : EmployeeComponent
    //         }
    //     ]
    // }
];
