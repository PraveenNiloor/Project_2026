import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [NgFor],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

  StudentsDetailscollection:any=[];
  constructor(private http:HttpClient,private router: Router)
  {
    this.getAllStudentDetails();
  }

  

  getAllStudentDetails()
  {
    this.http.get('https://localhost:7109/api/EmployeeManagementSystem/get-EmployeesDetails').subscribe((res:any)=>
  {
debugger
      this.StudentsDetailscollection = res;
    
  })
  }

  navigateToEmp()
  {
this.router.navigateByUrl('employee');
  }
}
