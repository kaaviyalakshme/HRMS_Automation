import { PolicyData } from '@pages/policies/policiesPage';
import { uniqueSuffix } from '@utils/helpers';

export const policy: PolicyData = {
  name: 'Automation Work From Home Policy ' + uniqueSuffix(), // unique per run
  summary: 'Rules for working from home',
  content:
    '<p>Employees may work from home up to two days a week with their manager’s approval.</p>' +
    '<p>Employees must stay reachable during working hours.</p>',
};
