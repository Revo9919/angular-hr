import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { employees } from '../../employee-data';

@Component({
  selector: 'app-employee-add',
  standalone: false,
  templateUrl: './employee-add.html',
  styleUrl: './employee-add.css',
})
export class EmployeeAdd {
  private readonly router = inject(Router);

  name = '';
  department = '';
  role = '';

  save() {
    employees.push({
      id: employees.length + 1,
      name: this.name.trim(),
      department: this.department.trim(),
      role: this.role.trim(),
    });
    this.router.navigate(['/employees']);
  }
}
