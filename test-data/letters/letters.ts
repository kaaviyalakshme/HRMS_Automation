import { LetterTemplateData } from '@pages/letters/letterTemplatesPage';
import { GenerateLetterData } from '@pages/letters/generateLetterPage';
import { uniqueSuffix } from '@utils/helpers';

/** Offer letter template created in TC_016 (unique name per run). */
export const offerLetterTemplate: LetterTemplateData = {
  name: `Automation Offer Letter ${uniqueSuffix()}`,
  category: 'Offer',
  subject: 'Offer of Employment',
  heading: 'Offer of Employment',
  body: 'Dear {{ employee_name }},<br/>We are pleased to offer you employment with us. Your date of joining is {{ date_of_joining }}.',
};

/** Letter generated in TC_017 from the template above. */
export const letterToGenerate: GenerateLetterData = {
  employee: 'Kishore K', // must already have a CTC: offer letters use it for the salary table
  template: offerLetterTemplate.name,
};
