export type LocationData = {
  name: string;
  code: string;
  addressLine1: string;
  city: string;
  /** Typed into the State dropdown, e.g. "Tamilnadu". */
  state: string;
  pincode: string;
  country: string;
  /** Start of the Location Type option, e.g. "Re" for Regional. */
  locationType: string;
  timezone: string;
  geoFenceRadius: string;
  shiftStart: string;
  shiftEnd: string;
  isHeadquarters: boolean;
};

export type DesignationData = {
  name: string;
  code: string;
  grade: string;
  level: string;
  description: string;
};

export type DepartmentData = {
  name: string;
  code: string;
  location: string;
  /** "contains": pick the option containing `location`. "typing": type `location` into the dropdown. */
  pickLocationBy: 'contains' | 'typing';
  description: string;
};

export type EmployeeData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** YYYY-MM-DD */
  dateOfBirth: string;
  /** Start of the Gender option, e.g. "Ma" for Male. */
  gender: string;
  /** YYYY-MM-DD */
  dateOfJoining: string;
  department: string;
  designation: string;
};
