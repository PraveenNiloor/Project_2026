import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from '../login.component';
import { EmployeeComponent } from '../../employee/employee.component';
import { ProjectEmployeesComponent } from '../../project-employees/project-employees.component';

const routes: Routes = [
   {
          path : '',
          redirectTo : 'login',
          pathMatch : 'full'
      },
      {
          path:'login',
          component : LoginComponent
      },
          {
                      path:'employee',
                      component : EmployeeComponent
          },
        //    {
        //               path:'proj-employee',
        //               component : ProjectEmployeesComponent
        //   }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
