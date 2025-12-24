'use server';
/**
 * @fileOverview AI-powered triage and risk assessment flow.
 *
 * - triageAndAssessRisk - A function that triages symptoms and assesses risk.
 * - TriageAndRiskAssessmentInput - The input type for the triageAndAssessRisk function.
 * - TriageAndRiskAssessmentOutput - The return type for the triageAndAssessRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TriageAndRiskAssessmentInputSchema = z.object({
  symptoms: z
    .string()
    .describe('The symptoms reported by the patient.'),
  patientHistory: z
    .string()
    .optional()
    .describe('Relevant patient history, if available.'),
  age: z.number().optional().describe('The age of the patient.'),
  gender: z.string().optional().describe('The gender of the patient.'),
});
export type TriageAndRiskAssessmentInput = z.infer<typeof TriageAndRiskAssessmentInputSchema>;

const TriageAndRiskAssessmentOutputSchema = z.object({
  urgencyLevel: z
    .enum(['emergency', 'urgent', 'scheduled', 'self-care'])
    .describe('The urgency level of the patient condition.'),
  carePathway: z
    .string()
    .describe('Recommended care pathway for the patient.'),
  riskFactors: z
    .string()
    .optional()
    .describe('Any identified risk factors based on symptoms and history.'),
});
export type TriageAndRiskAssessmentOutput = z.infer<typeof TriageAndRiskAssessmentOutputSchema>;

export async function triageAndAssessRisk(
  input: TriageAndRiskAssessmentInput
): Promise<TriageAndRiskAssessmentOutput> {
  return triageAndAssessRiskFlow(input);
}

const triageAndAssessRiskPrompt = ai.definePrompt({
  name: 'triageAndAssessRiskPrompt',
  input: {schema: TriageAndRiskAssessmentInputSchema},
  output: {schema: TriageAndRiskAssessmentOutputSchema},
  prompt: `You are an AI-powered triage and risk assessment tool for a telehealth application.

  Based on the patient's reported symptoms, medical history (if provided), age, and gender, determine the appropriate urgency level, care pathway, and any potential risk factors.

  Symptoms: {{{symptoms}}}
  Patient History: {{{patientHistory}}}
  Age: {{{age}}}
  Gender: {{{gender}}}

  Respond with a JSON object:
  - urgencyLevel: One of 'emergency', 'urgent', 'scheduled', 'self-care'.
  - carePathway: A brief recommendation for the next steps in care. Consider telehealth, immediate in person visit, or self care.
  - riskFactors: A brief explanation of risk factors.
  Example:
  {
    "urgencyLevel": "urgent",
    "carePathway": "Please visit the nearest emergency room, as you may be experiencing a stroke.",
    "riskFactors": "High blood pressure and sudden onset of numbness are indicators of stroke."
  }
  `,
});

const triageAndAssessRiskFlow = ai.defineFlow(
  {
    name: 'triageAndAssessRiskFlow',
    inputSchema: TriageAndRiskAssessmentInputSchema,
    outputSchema: TriageAndRiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await triageAndAssessRiskPrompt(input);
    return output!;
  }
);
