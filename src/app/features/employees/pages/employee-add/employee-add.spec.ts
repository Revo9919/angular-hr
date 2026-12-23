import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { employees } from '../../employee-data';
import { EmployeeAdd } from './employee-add';

describe('EmployeeAdd', () => {
  it('adds the employee, and only when every field is filled in', async () => {
    TestBed.configureTestingModule({
      declarations: [EmployeeAdd],
      imports: [FormsModule, RouterModule.forRoot([{ path: 'employees', children: [] }])],
    });
    const fixture = TestBed.createComponent(EmployeeAdd);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const save = page.querySelector('button')!;
    expect(save.disabled).toBe(true);

    for (const input of page.querySelectorAll('input')) {
      input.value = ' Test ';
      input.dispatchEvent(new Event('input'));
    }
    await fixture.whenStable();
    fixture.detectChanges();
    expect(save.disabled).toBe(false);

    save.click();
    expect(employees.at(-1)).toEqual({ id: 4, name: 'Test', department: 'Test', role: 'Test' });
  });
});
