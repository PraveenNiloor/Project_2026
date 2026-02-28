import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from '../../dashboard/dashboard.component';
import { EmployeeComponent } from '../../employee/employee.component';
import { LayoutComponent } from '../layout.component';

const routes: Routes = [
         {
        path:'',
        component : LayoutComponent,
        children:[
            {
                path:'dashboard',
                component : DashboardComponent
            },
            {
                path:'employee',
                component : EmployeeComponent
            }
        ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LayoutRoutingModule { }
