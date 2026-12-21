import { DepartmentData } from '@pages/employees/department/DepartmentsPage';
import { DesignationData } from '@pages/employees/designation/DesignationsPage';
import { EmployeeData } from '@pages/employees/employee/EmployeesPage';
import { LocationData } from '@pages/employees/location/LocationsPage';
import { randomNumber, uniqueSuffix } from '@utils/helpers';

/**
 * Employees module data, created ONCE per run by TC_005 → TC_008:
 *   location → designation → department (linked to that location) → employee (in that department and designation).
 * Every name gets the same unique `id`, so reruns don't hit "already exists",
 * and the employee picks exactly the department and designation created earlier in this run.
 */
function buildEmployeeSetup(id: string) {
  const location: LocationData = {
    name: `Salem ${id}`,
    code: `SA${id}`,
    addressLine1: 'No.1,ABC main Road',
    city: 'Salem',
    state: 'Tamilnadu',
    pincode: '636001',
    country: 'IN',
    locationType: 'Re',
    timezone: 'Asia/Kolkata',
    geoFenceRadius: '500',
    shiftStart: '10:00',
    shiftEnd: '17:00',
    isHeadquarters: true,
  };

  const designation: DesignationData = {
    name: `Full Stack Developer ${id}`,
    code: `FS-${id}`,
    grade: 'L4',
    level: '4',
    description: 'Full stack developer responsible for developing software',
  };

  const department: DepartmentData = {
    name: `IT ${id}`,
    code: `IT-${id}`,
    location: location.name, // the location created in TC_005
    description: 'Developing software',
  };

  const employee: EmployeeData = {
    firstName: 'Kaaviya',
    lastName: 'K',
    email: `kaaviya.${id}@gmail.com`,
    phone: `7${randomNumber(100000000, 999999999)}`,
    dateOfBirth: '2005-01-01',
    gender: 'Ma',
    dateOfJoining: '2027-01-01',
    department: department.name, // the department created in TC_007
    designation: designation.name, // the designation created in TC_006
  };

  return { location, designation, department, employee };
}

export const employeeSetup = buildEmployeeSetup(uniqueSuffix());
