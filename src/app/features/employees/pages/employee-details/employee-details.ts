import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { employees } from '../../employee-data';

@Component({
  selector: 'app-employee-details',
  standalone: false,
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails {
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  employee = employees.find((item) => item.id === this.id);
}
