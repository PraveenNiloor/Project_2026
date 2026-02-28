import { AfterViewInit, Component, ElementRef, OnInit, signal, ViewChild, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { employee } from '../employee/employee';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-employees',
  imports: [FormsModule, CommonModule],
  templateUrl: './project-employees.component.html',
  styleUrl: './project-employees.component.css'
})
export class ProjectEmployeesComponent implements OnInit {

  // ngAfterViewInit(): void {
  //   this.textvalue = this.mytext.nativeElement.value;
  //   debugger
  // }

  //@ViewChild('txt') mytext!: ElementRef;
  isSubmited: boolean = false;
  textvalue: string = '';
  showValue: string = '';

  cityList:string[]=['Pune','Bangalore','Mumbai','Nagpur']

  employeesArray:any[]=[
    { firstName:'Praveen',lastName:'Niloor',City:'Pune'},
    { firstName:'Arun',lastName:'Niloor',City:'Kalaburagi'},
    { firstName:'Vinay',lastName:'Davanagere',City:'Bangalore'},
    { firstName:'Vijay',lastName:'Hassan',City:'Noida'},
  ]
  ngOnInit(): void {
    // const value = this.mytext.nativeElement.value;
    // debugger
  }

  Read() {
    debugger
    this.showValue = this.textvalue;
    this.isSubmited = true;
  }

  CityChange()
  {
    alert("CityfirstNameName changed")
  }

  firstName = signal<string>("");

  ShowSignal()
  {
    debugger
    this.firstName.update(value=>"new value gets updated");
  }
}