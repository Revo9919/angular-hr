export type Employee = {
    id: number;
    name: string;
    department: string;
    role: string;
};

export const employees: Employee[] = [
    {
        id: 1,
        name: 'Ahmed Ali',
        department: 'IT',
        role: 'Developer'
    },
    {
        id: 2,
        name: 'Mohamed Samy',
        department: 'HR',
        role: 'HR Manager'
    },
    {
        id: 3,
        name: 'Ali Hassan',
        department: 'Finance',
        role: 'Accountant'
    }
];