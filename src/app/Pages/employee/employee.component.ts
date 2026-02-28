import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { employee } from './employee';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {

  
  isEditMode: boolean = false;

    
       constructor(@Inject(PLATFORM_ID) private platformId: Object,private http:HttpClient,private router: Router) {}
       
  ngOnInit(): void {

       if (isPlatformBrowser(this['platformId'])) {
     let localdata = localStorage.getItem("EmpDetails");
    if (localdata != null) {
      this.userList = JSON.parse(localdata);
    }
    }
 
  }

  emp: employee = new employee();
  isNewUser: boolean = false;
  userList: employee[] = [];

  changeView() {
    this.isNewUser = !this.isNewUser;
  }

  onEdit(data: employee) {
    debugger
    this.emp = data;
    this.changeView();
  }

  onUpdate() {
    debugger
    const records = this.userList.find(a => a.empId === this.emp.empId)
    if (records != undefined) {
      records.firstName = this.emp.firstName;
      records.lastName = this.emp.lastName;
      records.userName = this.emp.userName;
      records.city = this.emp.city;
      records.state = this.emp.state;
      records.zipcode = this.emp.zipcode;

    localStorage.setItem("EmpDetails", JSON.stringify(this.userList));
    alert("Employee Updated Successfully!!!")
    this.emp = new employee();
    this.changeView();
    }
    else{
      alert("Employee details are empty")
    }


  }
  onDelete(empId: number | undefined)
  {
    debugger
    const isdelete = confirm("Are You Sure want to delete an Employee");
    if(isdelete)
    {
      const i = this.userList.findIndex(a=>a.empId===empId);
      this.userList.splice(i,1);
      localStorage.setItem("EmpDetails", JSON.stringify(this.userList));
      alert("Employee Deleted Successfully!!!")
      this.emp = new employee();
    }
  }

  onSave() {
    debugger
    if (this.emp.firstName != undefined && this.emp.userName != undefined) {
     // this.emp.empId = this.userList.length + 1;
     this.emp.empId = this.userList.length > 0
  ? Math.max(...this.userList.map(e => e.empId || 0)) + 1
  : 0;

      this.userList.push(this.emp)
      localStorage.setItem("EmpDetails", JSON.stringify(this.userList));
      alert("Employee Saved Successfully!!!")
      this.emp = new employee();
      this.changeView();
    }
    else {
      alert("Please Enter the Employee Details")
    }
  }

  AllEmployeeDetails()
  {
    debugger
 this.router.navigateByUrl('layout');
  }
}
