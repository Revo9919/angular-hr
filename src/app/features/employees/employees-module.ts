import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { EmployeesRoutingModule } from './employees-routing-module';
import { EmployeeAdd } from './pages/employee-add/employee-add';
import { EmployeeDetails } from './pages/employee-details/employee-details';
import { EmployeeList } from './pages/employee-list/employee-list';
@NgModule({
  declarations: [EmployeeList, EmployeeDetails, EmployeeAdd],
  imports: [CommonModule, EmployeesRoutingModule, FormsModule],
})
export class EmployeesModule { }
