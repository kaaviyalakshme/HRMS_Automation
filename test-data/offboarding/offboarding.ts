import { OffboardingData } from '@pages/offboarding/offboardingDashboardPage';
import { OffboardingTemplateData } from '@pages/offboarding/offboardingTemplatesPage';
import { uniqueSuffix } from '@utils/helpers';

const nextYear = new Date().getFullYear() + 1;

// "Kaaviya K" is the employee that TC_008 creates on every run. Employees who already have an
// open offboarding are not offered by the app, so the first one still available is picked.
export const offboarding: OffboardingData = {
  employee: 'Kaaviya K',
  exitReason: 'Resignation',
  resignationDate: `${nextYear}-01-01`,
  lastWorkingDay: `${nextYear}-01-31`,
  noticePeriodDays: '30',
};

export const offboardingTemplate: OffboardingTemplateData = {
  name: `Automation Exit Template ${uniqueSuffix()}`, // unique per run
  department: 'IT',
  description: 'Created by automation',
  tasks: [
    { title: 'Return laptop and ID card', role: 'Employee', category: 'IT', dueDays: '1' },
    {
      title: 'Knowledge transfer to team',
      role: 'Manager',
      category: 'Knowledge Transfer',
      dueDays: '5',
    },
  ],
};
