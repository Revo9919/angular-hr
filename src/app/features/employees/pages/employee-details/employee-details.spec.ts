import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, RouterModule, convertToParamMap } from '@angular/router';
import { EmployeeDetails } from './employee-details';

describe('EmployeeDetails', () => {
  async function heading(id: string) {
    TestBed.configureTestingModule({
      declarations: [EmployeeDetails],
      imports: [RouterModule.forRoot([])],
      providers: [
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ id }) } } },
      ],
    });
    const fixture = TestBed.createComponent(EmployeeDetails);
    await fixture.whenStable();
    return fixture.nativeElement.querySelector('h1').textContent;
  }

  it('shows the employee from the address', async () => {
    expect(await heading('2')).toBe('Mohamed Samy');
  });

  it('says so when there is no such employee', async () => {
    expect(await heading('99')).toBe('Employee not found');
  });
});
