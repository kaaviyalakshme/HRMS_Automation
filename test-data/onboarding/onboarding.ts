import { ChecklistData } from '@pages/onboarding/OnboardingDashboardPage';
import { TemplateData } from '@pages/onboarding/OnboardingTemplatesPage';
import { randomLetters, randomNumber, uniqueSuffix } from '@utils/helpers';

export const checklist: ChecklistData = {
  candidateName: `Candidate ${randomLetters(5)}`, // letters only, unique per run
  personalEmail: `auto.candidate.${uniqueSuffix()}@gmail.com`,
  phone: `9${randomNumber(100000000, 999999999)}`,
  joiningDate: `${new Date().getFullYear() + 1}-01-15`,
  employmentType: 'Full Time',
  department: 'IT',
  designation: 'Full Stack Developer',
};

export const template: TemplateData = {
  name: `Automation Onboarding Template ${uniqueSuffix()}`, // unique per run
  department: 'IT',
  description: 'Created by automation',
  tasks: [
    { title: 'Laptop and email setup', role: 'IT', category: 'IT', dueDays: '1' },
    { title: 'Submit joining documents', role: 'Employee', category: 'HR', dueDays: '3' },
  ],
};
