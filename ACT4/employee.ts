import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Employee {
  private employeesData = [
    {
      id: 101,
      firstName: 'Joseph',
      lastName: 'Dizon',
      email: 'jdizon@hau.edu.ph',
    },
    {
      id: 102,
      firstName: 'James',
      lastName: 'Atienza',
      email: 'jatienza@hau.edu.ph'
    },
    {
      id: 103,
      firstName: 'John',
      lastName: 'Cena',
      email: 'jcena@hau.edu.ph'
    },
    {
      id: 104,
      firstName: 'Robert',
      lastName: 'Quintana',
      email: 'rquintana@hau.edu.ph'
    },
    {
      id: 105,
      firstName: 'Ericka',
      lastName: 'Gavino',
      email: 'egavino@hau.edu.ph'
    }
  ];

  getEmployees() {
    return this.employeesData;
  }

  public employees: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  }[] = [];

  constructor() {
    this.employees = this.getEmployees();
  }
}
