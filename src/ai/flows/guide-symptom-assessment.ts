'use server';
/**
 * @fileOverview Guides the patient through a symptom assessment with structured questions.
 *
 * - guideSymptomAssessment - A function that handles the symptom assessment process.
 * - GuideSymptomAssessmentInput - The input type for the guideSymptomAssessment function.
 * - GuideSymptomAssessmentOutput - The return type for the guideSymptomAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GuideSymptomAssessmentInputSchema = z.object({
  symptoms: z
    .string()
    .describe('The symptoms that the patient is currently experiencing.'),
  medicalHistory: z
    .string()
    .optional()
    .describe('The medical history of the patient.'),
  age: z.number().optional().describe('The age of the patient.'),
  sex: z.string().optional().describe('The sex of the patient.'),
});
export type GuideSymptomAssessmentInput = z.infer<
  typeof GuideSymptomAssessmentInputSchema
>;

const GuideSymptomAssessmentOutputSchema = z.object({
  nextQuestion: z
    .string()
    .describe('The next question to ask the patient about their symptoms.'),
  suggestedDiagnosis: z
    .string()
    .optional()
    .describe('A potential diagnosis based on the symptoms provided.'),
  urgencyAdvice: z
    .string()
    .optional()
    .describe(
      'Advice on whether the patient should seek urgent medical attention.'
    ),
  suggestedMedicines: z
    .string()
    .optional()
    .describe('Suggested over-the-counter medicines for the symptoms.'),
  homeRemedies: z
    .string()
    .optional()
    .describe('Suggested home remedies for the symptoms.'),
});
export type GuideSymptomAssessmentOutput = z.infer<
  typeof GuideSymptomAssessmentOutputSchema
>;

export async function guideSymptomAssessment(
  input: GuideSymptomAssessmentInput
): Promise<GuideSymptomAssessmentOutput> {
  return guideSymptomAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'guideSymptomAssessmentPrompt',
  input: {schema: GuideSymptomAssessmentInputSchema},
  output: {schema: GuideSymptomAssessmentOutputSchema},
  prompt: `You are an AI assistant designed to guide patients through a symptom assessment.

  Based on the symptoms, medical history, age, and sex provided, determine the next relevant question to ask the patient to gather more information about their condition.

  If enough information is gathered, suggest a potential diagnosis, over-the-counter medicines, home remedies, and provide advice on whether the patient should seek urgent medical attention.

  Symptoms: {{{symptoms}}}
  Medical History: {{{medicalHistory}}}
  Age: {{{age}}}
  Sex: {{{sex}}}
  \n
  Next Question:`,
});

const guideSymptomAssessmentFlow = ai.defineFlow(
  {
    name: 'guideSymptomAssessmentFlow',
    inputSchema: GuideSymptomAssessmentInputSchema,
    outputSchema: GuideSymptomAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
