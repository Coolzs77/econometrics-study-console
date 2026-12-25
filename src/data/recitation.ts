import { recitationQuestions as rawQuestions, TOTAL_RECITATION_QUESTIONS, TOTAL_RECITATION_POINTS } from './econometricsData';
import type { RecitationQuestion } from './types';

export const recitationQuestions: RecitationQuestion[] = rawQuestions;
export { TOTAL_RECITATION_QUESTIONS, TOTAL_RECITATION_POINTS };
export default recitationQuestions;
