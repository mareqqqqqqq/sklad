export interface Employee {
  personnelNumber: string;
  fullName: string;
  hireDate: string;
  dismissalDate: string | null;
}

export interface CreateEmployeeRequest {
  personnelNumber: string;
  fullName: string;
  hireDate?: string;
}

export interface UpdateEmployeeRequest {
  fullName?: string;
  hireDate?: string;
}
