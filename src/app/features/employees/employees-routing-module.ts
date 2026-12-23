import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeAdd } from './pages/employee-add/employee-add';
import { EmployeeDetails } from './pages/employee-details/employee-details';
import { EmployeeList } from './pages/employee-list/employee-list';

const routes: Routes = [
  {
    path: '',
    component: EmployeeList
  },
  {
    path: 'add',
    component: EmployeeAdd
  },
  {
    path: ':id',
    component: EmployeeDetails
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EmployeesRoutingModule { }
