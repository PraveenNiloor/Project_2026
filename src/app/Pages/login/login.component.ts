import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { loginObj } from './loginObj';
import { Router, RouterOutlet } from '@angular/router';
import { error } from 'console';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterOutlet],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginObj = new loginObj();
  //router = inject(Router);
    constructor(private http:HttpClient,private router: Router){

       }
  
  loginForm: FormGroup = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  }
  );

   onLogin()
  {
    //debugger
    this.loginObj.emailid = this.loginForm.controls['username'].value,
    this.loginObj.password = this.loginForm.controls['password'].value,
    this.http.post('https://localhost:7109/api/Auth/usersLogin',this.loginObj).subscribe((res:any)=>
    {
      debugger
      localStorage.setItem("AngularToken",res.accessToken)
      alert("Logged in successfully");
      this.router.navigateByUrl('employee');
    })
  }
}
