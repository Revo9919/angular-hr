import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { employees } from '../../employee-data';
import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  it('shows one row per employee', async () => {
    TestBed.configureTestingModule({
      declarations: [EmployeeList],
      imports: [RouterModule.forRoot([])],
    });
    const fixture = TestBed.createComponent(EmployeeList);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(employees.length);
  });
});
