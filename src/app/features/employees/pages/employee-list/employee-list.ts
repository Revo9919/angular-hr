import { Component } from '@angular/core';
import { employees } from '../../employee-data';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  employees = employees;
}
